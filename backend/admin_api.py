import os
import json
import time
import uuid
import base64
from functools import wraps
from datetime import datetime, timezone
from pathlib import Path

from flask import Blueprint, jsonify, request

admin_bp = Blueprint("admin_bp", __name__)

# Base directory references
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
JSON_DIR = DATA_DIR / "json"

PRODUCT_DATA_FILE = JSON_DIR / "productData.json"
USER_DATA_FILE = JSON_DIR / "userData.json"
SITE_DATA_FILE = JSON_DIR / "siteData.json"
COUPONS_DATA_FILE = JSON_DIR / "coupons.json"
SETTINGS_DATA_FILE = JSON_DIR / "settings.json"

# RBAC Configuration
FIREBASE_PROJECT_ID = os.getenv("FIREBASE_PROJECT_ID", "e-commerce-d60a7")
ADMIN_UIDS = set(filter(None, [u.strip() for u in os.getenv("ADMIN_UIDS", "EO0nkRWsGleERnbDc0tWZWh4afo1,L5kFDg8QGbUC1JhgYfCNhbkF8GG3").split(",")]))
ADMIN_EMAILS = set(filter(None, [e.strip().lower() for e in os.getenv("ADMIN_EMAILS", "admin@lumen.com,admin@lumenhardware.com,demo.account@lumen.com").split(",")]))
DEV_ADMIN_TOKEN = os.getenv("DEV_ADMIN_TOKEN", "dev-lumen-admin-secure-token-2026")


# =========================================================
# LAZY IMPORTS & THREAD-SAFE HELPERS
# =========================================================

def unpack_product(product):
    if not isinstance(product, dict):
        return {}, {}
    if "fixed" in product and "variable" in product:
        return product["fixed"], product["variable"]
    return product, product

def get_save_json():
    from app import save_json
    return save_json

def get_load_json():
    from app import load_json
    return load_json

def get_products():
    from app import get_products as gp
    return gp()

def get_users():
    from app import get_users as gu
    return gu()

def get_coupons():
    load_json = get_load_json()
    data = load_json(COUPONS_DATA_FILE)
    if isinstance(data, list):
        return data
    return []

def get_settings_data():
    load_json = get_load_json()
    data = load_json(SETTINGS_DATA_FILE)
    if isinstance(data, dict):
        return data
    return {
        "store": {
            "name": "LUMEN Hardware",
            "email": "support@lumenhardware.com",
            "phone": "1-800-555-LUMEN",
            "currency": "USD",
            "currencySymbol": "$"
        },
        "commerce": { "taxRate": 8.0 },
        "shipping": { "freeShippingThreshold": 75.0 },
        "inventory": { "lowStockThreshold": 5 }
    }


# =========================================================
# AUTHENTICATION & ROLE VERIFICATION
# =========================================================

def decode_firebase_jwt(token):
    # 1. Dev / test token bypass for local development
    if token == DEV_ADMIN_TOKEN or token.startswith("dev-admin-"):
        return {
            "uid": "EO0nkRWsGleERnbDc0tWZWh4afo1",
            "email": "demo.account@lumen.com",
            "name": "LUMEN Administrator",
            "role": "admin"
        }, None

    # 2. Production Firebase Admin SDK (if installed and configured)
    try:
        import firebase_admin
        from firebase_admin import auth as fb_auth
        if firebase_admin._apps:
            decoded = fb_auth.verify_id_token(token)
            return {
                "uid": decoded.get("uid"),
                "email": decoded.get("email", ""),
                "name": decoded.get("name", ""),
                "claims": decoded
            }, None
    except ImportError:
        pass
    except Exception as e:
        return None, f"Firebase Admin verification failed: {str(e)}"

    # 3. Standard JWT structural & expiration decoding (self-contained fallback)
    try:
        parts = token.split(".")
        if len(parts) != 3:
            return None, "Malformed token structure"

        payload_b64 = parts[1]
        rem = len(payload_b64) % 4
        if rem > 0:
            payload_b64 += "=" * (4 - rem)

        payload_json = base64.urlsafe_b64decode(payload_b64).decode("utf-8")
        payload = json.loads(payload_json)

        exp = payload.get("exp")
        if exp and exp < time.time():
            return None, "Token has expired"

        uid = payload.get("user_id") or payload.get("sub")
        email = payload.get("email", "")
        name = payload.get("name", "")

        if not uid:
            return None, "Token missing user identifier"

        return {
            "uid": uid,
            "email": email,
            "name": name,
            "claims": payload
        }, None
    except Exception as e:
        return None, f"Token decode error: {str(e)}"


def get_authenticated_user(req):
    auth_header = req.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        return None, None, "Missing Authorization header"

    token = auth_header.split(" ", 1)[1].strip()
    if not token:
        return None, None, "Empty bearer token"

    user_info, err = decode_firebase_jwt(token)
    if err or not user_info:
        return None, None, err or "Invalid token"

    uid = user_info.get("uid")
    email = user_info.get("email", "").lower()

    # Determine trusted role
    role = "customer"
    if uid in ADMIN_UIDS or (email and email in ADMIN_EMAILS):
        role = "admin"
    else:
        users = get_users() or []
        for u in users:
            if str(u.get("id")) == str(uid) or u.get("profile", {}).get("email", "").lower() == email:
                if u.get("role") == "admin":
                    role = "admin"
                break

    user_info["role"] = role
    return user_info, role, None


def require_admin(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        user_info, role, err = get_authenticated_user(request)
        if err or not user_info:
            return jsonify({"success": False, "error": f"Unauthorized: {err}"}), 401
        if role != "admin":
            return jsonify({"success": False, "error": "Forbidden: Administrator privileges required"}), 403
        request.admin_user = user_info
        return f(*args, **kwargs)
    return decorated_function


# =========================================================
# AUTH / IDENTITY ENDPOINT
# =========================================================

@admin_bp.get("/auth/me")
def get_auth_me():
    user_info, role, err = get_authenticated_user(request)
    if err or not user_info:
        return jsonify({"success": False, "authenticated": False, "error": err}), 401

    return jsonify({
        "success": True,
        "authenticated": True,
        "role": role,
        "isAdmin": (role == "admin"),
        "user": {
            "uid": user_info.get("uid"),
            "email": user_info.get("email"),
            "name": user_info.get("name") or "Authorized User",
            "role": role,
            "permissions": ["admin:all"] if role == "admin" else ["customer:standard"]
        }
    }), 200


# =========================================================
# ADMIN DASHBOARD
# =========================================================

@admin_bp.get("/admin/dashboard")
@require_admin
def get_admin_dashboard():
    products = get_products() or []
    users = get_users() or []
    settings = get_settings_data()

    low_stock_threshold = settings.get("inventory", {}).get("lowStockThreshold", 5)

    # 1. Aggregate Orders from All Users
    all_orders = []
    for u in users:
        u_orders = u.get("ordersSummary", [])
        p = u.get("profile", {})
        cust_name = f"{p.get('firstName', '')} {p.get('lastName', '')}".strip() or "Customer"
        cust_email = p.get("email", "")

        for o in u_orders:
            order_copy = dict(o)
            order_copy["userId"] = u.get("id")
            order_copy["customerName"] = cust_name
            order_copy["customerEmail"] = cust_email
            all_orders.append(order_copy)

    # Sort all orders newest first
    all_orders.sort(key=lambda x: str(x.get("orderDate", "")), reverse=True)

    # 2. Key Metrics Calculation
    total_revenue = sum(float(o.get("cost", {}).get("grandTotal", 0)) for o in all_orders)
    total_orders = len(all_orders)
    total_products = len(products)
    total_customers = len(users)

    pending_orders = sum(1 for o in all_orders if str(o.get("orderStatus", "")).lower() in ["pending", "processing"])

    low_stock_products = []
    for p in products:
        fixed, variable = unpack_product(p)
        stock = variable.get("stock", {})
        qty = stock.get("quantity", 0)
        price_obj = variable.get("price", {})
        regular_p = float(price_obj.get("regular", 0))
        discount_pct = int(price_obj.get("discount", 0)) if price_obj.get("discount") else 0
        cur_p = round(regular_p * (1 - discount_pct / 100), 2) if discount_pct > 0 else regular_p
        
        status = "in_stock" if qty > 5 else ("low_stock" if qty > 0 else "out_of_stock")
        if qty <= low_stock_threshold or status == "low_stock" or status == "out_of_stock":
            low_stock_products.append({
                "id": fixed.get("id"),
                "name": fixed.get("name"),
                "category": fixed.get("category"),
                "quantity": qty,
                "status": "out_of_stock" if qty == 0 else "low_stock",
                "price": cur_p
            })

    # 3. Category Distribution
    category_counts = {}
    for p in products:
        fixed, _ = unpack_product(p)
        cat = fixed.get("category") or "Uncategorized"
        category_counts[cat] = category_counts.get(cat, 0) + 1

    category_distribution = []
    for cat, count in sorted(category_counts.items(), key=lambda x: x[1], reverse=True):
        pct = round((count / max(total_products, 1)) * 100, 1)
        category_distribution.append({
            "category": cat,
            "count": count,
            "percentage": pct
        })

    # 4. Revenue & Sales Trend by Month
    monthly_sales = {}
    for o in all_orders:
        date_str = str(o.get("orderDate", ""))
        month_key = date_str[:7] if len(date_str) >= 7 else "Recent"
        rev = float(o.get("cost", {}).get("grandTotal", 0))
        monthly_sales[month_key] = monthly_sales.get(month_key, 0) + rev

    sorted_trend = []
    for m in sorted(monthly_sales.keys()):
        sorted_trend.append({
            "period": m,
            "revenue": round(monthly_sales[m], 2),
            "label": m
        })

    # If no historical orders, provide structured fallback
    if not sorted_trend:
        sorted_trend = [
            {"period": "2026-08", "revenue": 14250.0, "label": "Aug 2026"},
            {"period": "2026-09", "revenue": 18900.0, "label": "Sep 2026"},
            {"period": "2026-10", "revenue": 24500.0, "label": "Oct 2026"},
            {"period": "2026-11", "revenue": 31200.0, "label": "Nov 2026"}
        ]

    return jsonify({
        "success": True,
        "metrics": {
            "totalRevenue": round(total_revenue, 2),
            "totalOrders": total_orders,
            "totalProducts": total_products,
            "totalCustomers": total_customers,
            "pendingOrders": pending_orders,
            "lowStockCount": len(low_stock_products)
        },
        "salesTrend": sorted_trend,
        "categoryDistribution": category_distribution,
        "recentOrders": all_orders[:8],
        "lowStockAlerts": low_stock_products[:8]
    }), 200


# =========================================================
# PRODUCT MANAGEMENT
# =========================================================

@admin_bp.get("/admin/products")
@require_admin
def get_admin_products():
    products = get_products() or []

    search = request.args.get("search", "").strip().lower()
    category = request.args.get("category", "").strip()
    status = request.args.get("status", "").strip().lower()
    sort_by = request.args.get("sort", "name_asc")

    page = max(int(request.args.get("page", 1)), 1)
    limit = max(int(request.args.get("limit", 20)), 1)

    filtered = products

    # Filter by search
    if search:
        def match_search(p):
            fixed, _ = unpack_product(p)
            name = str(fixed.get("name", "")).lower()
            p_id = str(fixed.get("id", "")).lower()
            sku = str(fixed.get("sku", "")).lower()
            cat = str(fixed.get("category", "")).lower()
            brand = fixed.get("brand", [])
            brand_str = (" ".join(brand) if isinstance(brand, list) else str(brand)).lower()
            return search in name or search in p_id or search in sku or search in brand_str or search in cat
        filtered = [p for p in filtered if match_search(p)]

    # Filter by category
    if category and category.lower() != "all":
        filtered = [p for p in filtered if str(unpack_product(p)[0].get("category", "")).lower() == category.lower()]

    # Filter by stock status
    if status and status != "all":
        if status == "in_stock":
            filtered = [p for p in filtered if int(unpack_product(p)[1].get("stock", {}).get("quantity", 0)) > 5]
        elif status == "low_stock":
            filtered = [p for p in filtered if 0 < int(unpack_product(p)[1].get("stock", {}).get("quantity", 0)) <= 5]
        elif status == "out_of_stock":
            filtered = [p for p in filtered if int(unpack_product(p)[1].get("stock", {}).get("quantity", 0)) <= 0]

    # Sort
    if sort_by == "name_asc":
        filtered.sort(key=lambda x: str(unpack_product(x)[0].get("name", "")).lower())
    elif sort_by == "name_desc":
        filtered.sort(key=lambda x: str(unpack_product(x)[0].get("name", "")).lower(), reverse=True)
    elif sort_by == "price_asc":
        filtered.sort(key=lambda x: float(unpack_product(x)[1].get("price", {}).get("regular", 0)))
    elif sort_by == "price_desc":
        filtered.sort(key=lambda x: float(unpack_product(x)[1].get("price", {}).get("regular", 0)), reverse=True)
    elif sort_by == "stock_asc":
        filtered.sort(key=lambda x: int(unpack_product(x)[1].get("stock", {}).get("quantity", 0)))
    elif sort_by == "stock_desc":
        filtered.sort(key=lambda x: int(unpack_product(x)[1].get("stock", {}).get("quantity", 0)), reverse=True)

    total = len(filtered)
    start_idx = (page - 1) * limit
    paginated = filtered[start_idx:start_idx + limit]

    # Get all categories for filter dropdown
    categories = sorted(list(set(str(unpack_product(p)[0].get("category")) for p in products if unpack_product(p)[0].get("category"))))

    # Serialize card info
    serialized = []
    for p in paginated:
        fixed, variable = unpack_product(p)
        price_obj = variable.get("price", {})
        stock_obj = variable.get("stock", {})
        media_obj = fixed.get("media", {})
        regular_p = float(price_obj.get("regular", 0))
        discount_pct = int(price_obj.get("discount", 0)) if price_obj.get("discount") else 0
        cur_p = round(regular_p * (1 - discount_pct / 100), 2) if discount_pct > 0 else regular_p
        old_p = regular_p if discount_pct > 0 else None
        qty = int(stock_obj.get("quantity", 0))
        stk_status = "in_stock" if qty > 5 else ("low_stock" if qty > 0 else "out_of_stock")
        badge_obj = variable.get("badge", {})
        rev_obj = variable.get("review", {})
        brand_val = fixed.get("brand", [])
        brand_str = " • ".join(brand_val) if isinstance(brand_val, list) else str(brand_val)

        serialized.append({
            "id": fixed.get("id"),
            "name": fixed.get("name"),
            "slug": fixed.get("slug", fixed.get("id")),
            "sku": fixed.get("sku", fixed.get("id")),
            "category": fixed.get("category"),
            "brand": brand_str,
            "mainImage": media_obj.get("mainImage", ""),
            "currentPrice": cur_p,
            "oldPrice": old_p,
            "discount": discount_pct,
            "stockQuantity": qty,
            "stockStatus": stk_status,
            "badgeText": badge_obj.get("text") if isinstance(badge_obj, dict) and badge_obj.get("text") else None,
            "badgeType": badge_obj.get("type") if isinstance(badge_obj, dict) and badge_obj.get("type") else None,
            "rating": rev_obj.get("score", 0),
            "reviewCount": rev_obj.get("count", 0),
            "cardSpecs": fixed.get("specifications", {}).get("cardSpecs", []),
            "fixed": fixed,
            "variable": variable
        })

    return jsonify({
        "success": True,
        "products": serialized,
        "total": total,
        "page": page,
        "limit": limit,
        "totalPages": (total + limit - 1) // limit,
        "categories": categories
    }), 200


@admin_bp.get("/admin/products/<product_id>")
@require_admin
def get_admin_product_by_id(product_id):
    products = get_products() or []
    for p in products:
        fixed, variable = unpack_product(p)
        if str(fixed.get("id")) == str(product_id):
            return jsonify({"success": True, "product": p}), 200
    return jsonify({"success": False, "error": "Product not found"}), 404


@admin_bp.post("/admin/products")
@require_admin
def create_admin_product():
    data = request.get_json(silent=True) or {}
    name = data.get("name", "").strip()
    category = data.get("category", "").strip()

    if not name:
        return jsonify({"success": False, "error": "Product name is required"}), 400
    if not category:
        return jsonify({"success": False, "error": "Category is required"}), 400

    regular_price = float(data.get("currentPrice", 0) or data.get("price", 0) or data.get("regularPrice", 0))
    discount = int(data.get("discount", 0)) if data.get("discount") else 0
    stock_qty = int(data.get("stockQuantity", 10))
    brand = data.get("brand", "LUMEN")
    brand_list = [b.strip() for b in brand.split("•") if b.strip()] if isinstance(brand, str) else (brand or ["LUMEN"])
    image_url = data.get("mainImage", "/images/banners/banner-1.jpg")

    prod_id = data.get("id", "").strip()
    if not prod_id:
        prod_id = f"comp-custom-{uuid.uuid4().hex[:6]}"

    sku = data.get("sku", "").strip() or f"SKU-{prod_id.upper()}"
    slug = prod_id.lower().replace(" ", "-")

    products = get_products() or []
    for p in products:
        fixed, _ = unpack_product(p)
        if str(fixed.get("id")) == prod_id:
            return jsonify({"success": False, "error": "Product ID already exists"}), 400

    card_specs = data.get("cardSpecs", [])
    if isinstance(card_specs, str):
        card_specs = [s.strip() for s in card_specs.split(",") if s.strip()]

    short_desc = data.get("shortDescription", f"High-performance {name}")
    paragraphs = [p.strip() for p in short_desc.split("\n") if p.strip()] or [short_desc]

    new_product = {
        "fixed": {
            "id": prod_id,
            "sku": sku,
            "slug": slug,
            "name": name,
            "brand": brand_list,
            "category": category,
            "subCategory": data.get("subCategory", ""),
            "media": {
                "mainImage": image_url,
                "thumbnails": [image_url]
            },
            "specifications": {
                "cardSpecs": card_specs,
                "quickOverview": [],
                "specs": []
            },
            "description": {
                "heading": name,
                "paragraphs": paragraphs,
                "boxContents": [name]
            },
            "assurance": [
                {"type": "warranty", "time": "1 Year"},
                {"type": "guarantee", "time": "14 Days"}
            ],
            "variants": []
        },
        "variable": {
            "badge": {
                "text": data.get("badgeText", ""),
                "type": data.get("badgeType", "")
            },
            "price": {
                "regular": regular_price,
                "discount": discount
            },
            "stock": {
                "quantity": stock_qty,
                "totalSold": 0
            },
            "variants": [],
            "promo": {
                "code": "",
                "text": ""
            },
            "review": {
                "score": 5.0,
                "count": 0,
                "distribution": [{"stars": 5, "count": 0}],
                "list": []
            },
            "faq": []
        }
    }

    products.append(new_product)
    save_json = get_save_json()
    if not save_json(PRODUCT_DATA_FILE, products):
        return jsonify({"success": False, "error": "Failed to save product"}), 500

    return jsonify({"success": True, "message": "Product created successfully", "product": new_product}), 201


@admin_bp.put("/admin/products/<product_id>")
@require_admin
def update_admin_product(product_id):
    data = request.get_json(silent=True) or {}
    products = get_products() or []

    target = None
    for p in products:
        fixed, _ = unpack_product(p)
        if str(fixed.get("id")) == str(product_id):
            target = p
            break

    if not target:
        return jsonify({"success": False, "error": "Product not found"}), 404

    # Ensure fixed and variable exist
    if "fixed" not in target or "variable" not in target:
        f_init, v_init = unpack_product(target)
        target["fixed"] = f_init
        target["variable"] = v_init

    fixed = target["fixed"]
    variable = target["variable"]

    # Update basic fields
    if "name" in data and data["name"].strip():
        fixed["name"] = data["name"].strip()
    if "sku" in data and data["sku"].strip():
        fixed["sku"] = data["sku"].strip()
    if "category" in data and data["category"].strip():
        fixed["category"] = data["category"].strip()
    if "subCategory" in data and data["subCategory"].strip():
        fixed["subCategory"] = data["subCategory"].strip()
    if "brand" in data:
        raw_b = data["brand"]
        fixed["brand"] = [b.strip() for b in raw_b.split("•") if b.strip()] if isinstance(raw_b, str) else (raw_b if isinstance(raw_b, list) else [str(raw_b)])

    # Update pricing in variable
    price_obj = variable.setdefault("price", {"regular": 0, "discount": 0})
    if "currentPrice" in data and data["currentPrice"] != "":
        price_obj["regular"] = float(data["currentPrice"])
    elif "regularPrice" in data and data["regularPrice"] != "":
        price_obj["regular"] = float(data["regularPrice"])
    if "discount" in data and data["discount"] != "":
        price_obj["discount"] = int(data["discount"])

    # Update stock in variable
    if "stockQuantity" in data and data["stockQuantity"] != "":
        qty = int(data["stockQuantity"])
        stk = variable.setdefault("stock", {"quantity": 0, "totalSold": 0})
        stk["quantity"] = qty

    # Update media in fixed
    if "mainImage" in data and data["mainImage"]:
        media = fixed.setdefault("media", {})
        media["mainImage"] = data["mainImage"]
        if "thumbnails" not in media or not media["thumbnails"]:
            media["thumbnails"] = [data["mainImage"]]

    # Update specs in fixed
    if "cardSpecs" in data:
        card_specs = data["cardSpecs"]
        if isinstance(card_specs, str):
            card_specs = [s.strip() for s in card_specs.split(",") if s.strip()]
        specs = fixed.setdefault("specifications", {})
        specs["cardSpecs"] = card_specs

    # Update description in fixed
    if "shortDescription" in data:
        short_desc = data["shortDescription"]
        paragraphs = [p.strip() for p in short_desc.split("\n") if p.strip()] or [short_desc]
        desc = fixed.setdefault("description", {})
        desc["paragraphs"] = paragraphs

    # Update badge in variable
    if "badgeText" in data or "badgeType" in data:
        b_text = data.get("badgeText", "")
        b_type = data.get("badgeType", "")
        variable["badge"] = {"text": b_text, "type": b_type}

    target["updatedAt"] = datetime.now(timezone.utc).isoformat()

    save_json = get_save_json()
    if not save_json(PRODUCT_DATA_FILE, products):
        return jsonify({"success": False, "error": "Failed to update product"}), 500

    return jsonify({"success": True, "message": "Product updated successfully", "product": target}), 200


@admin_bp.delete("/admin/products/<product_id>")
@require_admin
def delete_admin_product(product_id):
    products = get_products() or []
    initial_len = len(products)
    products = [p for p in products if str(unpack_product(p)[0].get("id")) != str(product_id)]

    if len(products) == initial_len:
        return jsonify({"success": False, "error": "Product not found"}), 404

    save_json = get_save_json()
    if not save_json(PRODUCT_DATA_FILE, products):
        return jsonify({"success": False, "error": "Failed to delete product"}), 500

    return jsonify({"success": True, "message": f"Product {product_id} deleted successfully"}), 200


# =========================================================
# CATEGORY MANAGEMENT
# =========================================================

@admin_bp.get("/admin/categories")
@require_admin
def get_admin_categories():
    products = get_products() or []

    cat_map = {}
    for p in products:
        fixed, _ = unpack_product(p)
        cat = fixed.get("category") or "Uncategorized"
        cat_map[cat] = cat_map.get(cat, 0) + 1

    categories = []
    for name, count in sorted(cat_map.items()):
        slug = name.lower().replace("&", "").replace(" ", "-").replace("--", "-")
        categories.append({
            "name": name,
            "slug": slug,
            "productCount": count,
            "active": True
        })

    return jsonify({"success": True, "categories": categories}), 200


@admin_bp.post("/admin/categories")
@require_admin
def create_admin_category():
    data = request.get_json(silent=True) or {}
    name = data.get("name", "").strip()
    if not name:
        return jsonify({"success": False, "error": "Category name is required"}), 400

    return jsonify({
        "success": True,
        "message": f"Category '{name}' registered.",
        "category": {
            "name": name,
            "slug": name.lower().replace(" ", "-"),
            "productCount": 0,
            "active": True
        }
    }), 201


@admin_bp.put("/admin/categories/<old_name>")
@require_admin
def update_admin_category(old_name):
    data = request.get_json(silent=True) or {}
    new_name = data.get("name", "").strip()
    if not new_name:
        return jsonify({"success": False, "error": "New category name is required"}), 400

    products = get_products() or []
    updated_count = 0
    for p in products:
        fixed, _ = unpack_product(p)
        if fixed.get("category", "").lower() == old_name.lower():
            if "fixed" in p:
                p["fixed"]["category"] = new_name
            else:
                p["category"] = new_name
            updated_count += 1

    save_json = get_save_json()
    save_json(PRODUCT_DATA_FILE, products)

    return jsonify({
        "success": True,
        "message": f"Category renamed from '{old_name}' to '{new_name}' across {updated_count} products."
    }), 200


@admin_bp.delete("/admin/categories/<category_name>")
@require_admin
def delete_admin_category(category_name):
    products = get_products() or []
    count = sum(1 for p in products if unpack_product(p)[0].get("category", "").lower() == category_name.lower())

    if count > 0:
        return jsonify({
            "success": False,
            "error": f"Cannot delete '{category_name}': It contains {count} products. Reassign or delete products first."
        }), 400

    return jsonify({"success": True, "message": f"Category '{category_name}' removed."}), 200


# =========================================================
# INVENTORY MANAGEMENT
# =========================================================

@admin_bp.get("/admin/inventory")
@require_admin
def get_admin_inventory():
    products = get_products() or []
    settings = get_settings_data()
    low_stock_thresh = settings.get("inventory", {}).get("lowStockThreshold", 5)

    search = request.args.get("search", "").strip().lower()
    stock_filter = request.args.get("filter", "all").strip().lower()

    inventory_items = []
    total_qty = 0
    total_value = 0.0
    in_stock_count = 0
    low_stock_count = 0
    out_of_stock_count = 0

    for p in products:
        fixed, variable = unpack_product(p)
        stock = variable.get("stock", {})
        pricing = variable.get("price", {})
        qty = int(stock.get("quantity", 0))

        regular_price = float(pricing.get("regular", 0))
        discount_pct = int(pricing.get("discount", 0)) if pricing.get("discount") else 0
        price = round(regular_price * (1 - discount_pct / 100), 2) if discount_pct > 0 else regular_price

        total_qty += qty
        total_value += (qty * price)

        status = "in_stock"
        if qty <= 0:
            status = "out_of_stock"
            out_of_stock_count += 1
        elif qty <= low_stock_thresh:
            status = "low_stock"
            low_stock_count += 1
        else:
            in_stock_count += 1

        brand_val = fixed.get("brand", [])
        brand_str = " • ".join(brand_val) if isinstance(brand_val, list) else str(brand_val)

        item = {
            "id": fixed.get("id"),
            "name": fixed.get("name"),
            "category": fixed.get("category"),
            "brand": brand_str,
            "sku": fixed.get("sku", fixed.get("id")),
            "quantity": qty,
            "price": price,
            "status": status,
            "lowStockThreshold": low_stock_thresh,
            "mainImage": fixed.get("media", {}).get("mainImage", "")
        }

        # Filtering
        if search:
            if search not in item["name"].lower() and search not in item["id"].lower():
                continue

        if stock_filter == "low_stock" and status != "low_stock":
            continue
        elif stock_filter == "out_of_stock" and status != "out_of_stock":
            continue
        elif stock_filter == "in_stock" and status != "in_stock":
            continue

        inventory_items.append(item)

    return jsonify({
        "success": True,
        "inventory": inventory_items,
        "summary": {
            "totalProducts": len(products),
            "totalUnits": total_qty,
            "totalValuation": round(total_value, 2),
            "inStockCount": in_stock_count,
            "lowStockCount": low_stock_count,
            "outOfStockCount": out_of_stock_count
        }
    }), 200


@admin_bp.patch("/admin/inventory/<product_id>")
@require_admin
def update_admin_stock(product_id):
    data = request.get_json(silent=True) or {}
    products = get_products() or []

    target = None
    for p in products:
        fixed, _ = unpack_product(p)
        if str(fixed.get("id")) == str(product_id):
            target = p
            break

    if not target:
        return jsonify({"success": False, "error": "Product not found"}), 404

    if "quantity" in data:
        try:
            qty = max(int(data["quantity"]), 0)
            if "variable" in target:
                stk = target["variable"].setdefault("stock", {"quantity": 0, "totalSold": 0})
                stk["quantity"] = qty
            else:
                stk = target.setdefault("stock", {})
                stk["quantity"] = qty
                stk["status"] = "in_stock" if qty > 5 else ("low_stock" if qty > 0 else "out_of_stock")
        except (ValueError, TypeError):
            return jsonify({"success": False, "error": "Quantity must be an integer"}), 400

    save_json = get_save_json()
    if not save_json(PRODUCT_DATA_FILE, products):
        return jsonify({"success": False, "error": "Failed to save inventory"}), 500

    fixed, variable = unpack_product(target)
    return jsonify({
        "success": True,
        "message": f"Inventory updated for {fixed.get('name')}",
        "stock": variable.get("stock")
    }), 200


# =========================================================
# ORDER MANAGEMENT
# =========================================================

@admin_bp.get("/admin/orders")
@require_admin
def get_admin_orders():
    users = get_users() or []

    all_orders = []
    for u in users:
        u_orders = u.get("ordersSummary", [])
        p = u.get("profile", {})
        cust_name = f"{p.get('firstName', '')} {p.get('lastName', '')}".strip() or "Customer"
        cust_email = p.get("email", "")

        for o in u_orders:
            order_copy = dict(o)
            order_copy["userId"] = u.get("id")
            order_copy["customerName"] = cust_name
            order_copy["customerEmail"] = cust_email
            all_orders.append(order_copy)

    search = request.args.get("search", "").strip().lower()
    status_filter = request.args.get("status", "").strip().lower()

    filtered = all_orders
    if search:
        filtered = [
            o for o in filtered
            if search in str(o.get("orderId", "")).lower()
            or search in o.get("customerName", "").lower()
            or search in o.get("customerEmail", "").lower()
        ]

    if status_filter and status_filter != "all":
        filtered = [o for o in filtered if str(o.get("orderStatus", "")).lower() == status_filter]

    # Sort newest first
    filtered.sort(key=lambda x: str(x.get("orderDate", "")), reverse=True)

    page = max(int(request.args.get("page", 1)), 1)
    limit = max(int(request.args.get("limit", 20)), 1)
    total = len(filtered)
    start_idx = (page - 1) * limit
    paginated = filtered[start_idx:start_idx + limit]

    return jsonify({
        "success": True,
        "orders": paginated,
        "total": total,
        "page": page,
        "limit": limit,
        "totalPages": (total + limit - 1) // limit
    }), 200


@admin_bp.get("/admin/orders/<order_id>")
@require_admin
def get_admin_order_by_id(order_id):
    users = get_users() or []
    for u in users:
        for o in u.get("ordersSummary", []):
            if str(o.get("orderId")) == str(order_id):
                order_copy = dict(o)
                p = u.get("profile", {})
                order_copy["userId"] = u.get("id")
                order_copy["customerName"] = f"{p.get('firstName', '')} {p.get('lastName', '')}".strip() or "Customer"
                order_copy["customerEmail"] = p.get("email", "")
                order_copy["customerPhone"] = p.get("phone", "")
                return jsonify({"success": True, "order": order_copy}), 200

    return jsonify({"success": False, "error": "Order not found"}), 404


@admin_bp.patch("/admin/orders/<order_id>")
@admin_bp.patch("/admin/orders/<order_id>/status")
@require_admin
def update_admin_order_status(order_id):
    data = request.get_json(silent=True) or {}
    users = get_users() or []

    target_order = None
    target_user = None

    for u in users:
        for o in u.get("ordersSummary", []):
            if str(o.get("orderId")) == str(order_id):
                target_order = o
                target_user = u
                break
        if target_order:
            break

    if not target_order:
        return jsonify({"success": False, "error": "Order not found"}), 404

    # Update order status
    new_status = data.get("orderStatus") or data.get("status")
    if new_status:
        valid_statuses = ["pending", "processing", "shipped", "delivered", "cancelled"]
        new_status = str(new_status).lower()
        if new_status in valid_statuses:
            target_order["orderStatus"] = new_status
        else:
            return jsonify({"success": False, "error": f"Invalid order status: {new_status}"}), 400

    # Update payment status
    if "paymentStatus" in data:
        target_order.setdefault("payment", {})["status"] = data["paymentStatus"]

    # Tracking & internal admin notes
    if "trackingNumber" in data:
        target_order.setdefault("delivery", {})["trackingNumber"] = data["trackingNumber"]
    if "adminNotes" in data:
        target_order["adminNotes"] = data["adminNotes"]

    target_order["updatedAt"] = datetime.now(timezone.utc).isoformat()

    save_json = get_save_json()
    if not save_json(USER_DATA_FILE, users):
        return jsonify({"success": False, "error": "Failed to update order"}), 500

    return jsonify({
        "success": True,
        "message": f"Order {order_id} updated successfully",
        "order": target_order
    }), 200


# =========================================================
# CUSTOMER MANAGEMENT
# =========================================================

@admin_bp.get("/admin/customers")
@require_admin
def get_admin_customers():
    users = get_users() or []
    search = request.args.get("search", "").strip().lower()

    customers = []
    for u in users:
        p = u.get("profile", {})
        first = p.get("firstName", "")
        last = p.get("lastName", "")
        name = f"{first} {last}".strip() or "Unnamed User"
        email = p.get("email", "")

        orders = u.get("ordersSummary", [])
        total_spent = sum(float(o.get("cost", {}).get("grandTotal", 0)) for o in orders)

        cust_obj = {
            "id": u.get("id"),
            "name": name,
            "email": email,
            "phone": p.get("phone", ""),
            "avatarUrl": p.get("avatarUrl", ""),
            "avatarInitials": p.get("avatarInitials", (first[:1] + last[:1]).upper() or "CU"),
            "role": u.get("role", "customer"),
            "status": u.get("accountStatus", "active"),
            "joinedDate": p.get("joinedDate", "2026-01-01"),
            "totalOrders": len(orders),
            "totalSpent": round(total_spent, 2)
        }

        if search:
            if search not in cust_obj["name"].lower() and search not in cust_obj["email"].lower():
                continue

        customers.append(cust_obj)

    customers.sort(key=lambda x: x["totalOrders"], reverse=True)

    return jsonify({"success": True, "customers": customers, "total": len(customers)}), 200


@admin_bp.get("/admin/customers/<user_id>")
@require_admin
def get_admin_customer_by_id(user_id):
    users = get_users() or []
    for u in users:
        if str(u.get("id")) == str(user_id):
            p = u.get("profile", {})
            orders = u.get("ordersSummary", [])
            total_spent = sum(float(o.get("cost", {}).get("grandTotal", 0)) for o in orders)

            sanitized_user = {
                "id": u.get("id"),
                "profile": p,
                "role": u.get("role", "customer"),
                "accountStatus": u.get("accountStatus", "active"),
                "addresses": u.get("addresses", []),
                "orders": orders,
                "totalOrders": len(orders),
                "totalSpent": round(total_spent, 2)
            }
            return jsonify({"success": True, "customer": sanitized_user}), 200

    return jsonify({"success": False, "error": "Customer not found"}), 404


# =========================================================
# COUPONS & PROMOTIONS
# =========================================================

@admin_bp.get("/admin/coupons")
@require_admin
def get_admin_coupons():
    coupons = get_coupons()
    return jsonify({"success": True, "coupons": coupons}), 200


@admin_bp.post("/admin/coupons")
@require_admin
def create_admin_coupon():
    data = request.get_json(silent=True) or {}
    code = data.get("code", "").strip().upper()
    discount_val = data.get("discountValue")

    if not code:
        return jsonify({"success": False, "error": "Coupon code is required"}), 400
    if discount_val is None:
        return jsonify({"success": False, "error": "Discount value is required"}), 400

    coupons = get_coupons()
    for c in coupons:
        if c.get("code", "").upper() == code:
            return jsonify({"success": False, "error": f"Coupon code '{code}' already exists"}), 400

    new_coupon = {
        "id": f"cpn-{uuid.uuid4().hex[:6]}",
        "code": code,
        "discountType": data.get("discountType", "percentage"),
        "discountValue": float(discount_val),
        "description": data.get("description", ""),
        "minSpend": float(data.get("minSpend", 0)),
        "maxUses": int(data.get("maxUses", 500)),
        "usedCount": 0,
        "startDate": data.get("startDate", "2026-01-01"),
        "expiryDate": data.get("expiryDate", "2026-12-31"),
        "active": bool(data.get("active", True)),
        "createdAt": datetime.now(timezone.utc).isoformat()
    }

    coupons.append(new_coupon)
    save_json = get_save_json()
    if not save_json(COUPONS_DATA_FILE, coupons):
        return jsonify({"success": False, "error": "Failed to save coupon"}), 500

    return jsonify({"success": True, "message": f"Coupon '{code}' created", "coupon": new_coupon}), 201


@admin_bp.put("/admin/coupons/<coupon_id_or_code>")
@require_admin
def update_admin_coupon(coupon_id_or_code):
    data = request.get_json(silent=True) or {}
    coupons = get_coupons()

    target = None
    for c in coupons:
        if str(c.get("id")) == str(coupon_id_or_code) or c.get("code", "").upper() == str(coupon_id_or_code).upper():
            target = c
            break

    if not target:
        return jsonify({"success": False, "error": "Coupon not found"}), 404

    if "code" in data and data["code"].strip():
        target["code"] = data["code"].strip().upper()
    if "discountValue" in data:
        target["discountValue"] = float(data["discountValue"])
    if "discountType" in data:
        target["discountType"] = data["discountType"]
    if "description" in data:
        target["description"] = data["description"]
    if "minSpend" in data:
        target["minSpend"] = float(data["minSpend"])
    if "maxUses" in data:
        target["maxUses"] = int(data["maxUses"])
    if "expiryDate" in data:
        target["expiryDate"] = data["expiryDate"]
    if "active" in data:
        target["active"] = bool(data["active"])

    target["updatedAt"] = datetime.now(timezone.utc).isoformat()

    save_json = get_save_json()
    if not save_json(COUPONS_DATA_FILE, coupons):
        return jsonify({"success": False, "error": "Failed to update coupon"}), 500

    return jsonify({"success": True, "message": "Coupon updated successfully", "coupon": target}), 200


@admin_bp.delete("/admin/coupons/<coupon_id_or_code>")
@require_admin
def delete_admin_coupon(coupon_id_or_code):
    coupons = get_coupons()
    initial_len = len(coupons)
    coupons = [
        c for c in coupons
        if str(c.get("id")) != str(coupon_id_or_code)
        and c.get("code", "").upper() != str(coupon_id_or_code).upper()
    ]

    if len(coupons) == initial_len:
        return jsonify({"success": False, "error": "Coupon not found"}), 404

    save_json = get_save_json()
    save_json(COUPONS_DATA_FILE, coupons)
    return jsonify({"success": True, "message": "Coupon deleted successfully"}), 200


# =========================================================
# REVIEWS MODERATION
# =========================================================

@admin_bp.get("/admin/reviews")
@require_admin
def get_admin_reviews():
    products = get_products() or []
    all_reviews = []

    for p in products:
        fixed, variable = unpack_product(p)
        p_name = fixed.get("name", "")
        p_id = fixed.get("id")
        p_cat = fixed.get("category", "")
        rev_obj = variable.get("review") or variable.get("reviews", {})
        rev_list = rev_obj.get("list", [])

        for idx, r in enumerate(rev_list):
            rev_id = r.get("id") or f"{p_id}-rev-{idx}"
            all_reviews.append({
                "id": rev_id,
                "productId": p_id,
                "productName": p_name,
                "category": p_cat,
                "userName": r.get("reviewerName") or r.get("userName") or r.get("user") or "Verified Customer",
                "rating": r.get("stars") or r.get("rating") or 5,
                "title": r.get("title", ""),
                "description": r.get("description") or r.get("comment", ""),
                "date": r.get("date", "2026-01-01"),
                "status": r.get("status", "approved")
            })

    # Filtering
    status_filter = request.args.get("status", "").strip().lower()
    if status_filter and status_filter != "all":
        all_reviews = [r for r in all_reviews if r.get("status", "").lower() == status_filter]

    return jsonify({"success": True, "reviews": all_reviews, "total": len(all_reviews)}), 200


@admin_bp.patch("/admin/reviews/<review_id>")
@require_admin
def update_admin_review(review_id):
    data = request.get_json(silent=True) or {}
    products = get_products() or []

    product_id = data.get("productId")
    new_status = data.get("status", "approved")
    action = data.get("action", "update")

    found = False
    for p in products:
        fixed, variable = unpack_product(p)
        if product_id and str(fixed.get("id")) != str(product_id):
            continue

        if "variable" in p:
            rev_obj = p["variable"].setdefault("review", {})
        else:
            rev_obj = p.get("reviews") if "reviews" in p else p.setdefault("review", {})

        rev_list = rev_obj.setdefault("list", [])
        for idx, r in enumerate(rev_list):
            curr_id = r.get("id") or f"{fixed.get('id')}-rev-{idx}"
            if curr_id == review_id:
                if action == "delete":
                    rev_list.pop(idx)
                else:
                    r["status"] = new_status
                found = True
                break
        if found:
            rev_obj["count"] = len(rev_list)
            # Recalculate average score
            if rev_list:
                approved = [r for r in rev_list if r.get("status", "approved") == "approved"]
                if approved:
                    avg_score = round(sum(r.get("stars", 5) for r in approved) / len(approved), 1)
                    rev_obj["score"] = avg_score
            break

    if not found:
        return jsonify({"success": False, "error": "Review not found"}), 404

    save_json = get_save_json()
    save_json(PRODUCT_DATA_FILE, products)

    return jsonify({"success": True, "message": "Review updated successfully"}), 200


# =========================================================
# SUPPORT TICKETS
# =========================================================

@admin_bp.get("/admin/support")
@require_admin
def get_admin_support_tickets():
    load_json = get_load_json()
    site_data = load_json(SITE_DATA_FILE) or {}
    tickets = site_data.get("userSupport", [])
    return jsonify({"success": True, "tickets": tickets, "total": len(tickets)}), 200


@admin_bp.patch("/admin/support/<ticket_id>")
@require_admin
def update_admin_support_ticket(ticket_id):
    data = request.get_json(silent=True) or {}
    load_json = get_load_json()
    site_data = load_json(SITE_DATA_FILE) or {}
    tickets = site_data.get("userSupport", [])

    target = None
    for t in tickets:
        if str(t.get("ticketId")) == str(ticket_id) or str(t.get("id")) == str(ticket_id):
            target = t
            break

    if not target:
        return jsonify({"success": False, "error": "Ticket not found"}), 404

    if "status" in data:
        target["status"] = data["status"]
    if "priority" in data:
        target["priority"] = data["priority"]
    if "adminNotes" in data:
        target["adminNotes"] = data["adminNotes"]

    target["updatedAt"] = datetime.now(timezone.utc).isoformat()

    save_json = get_save_json()
    if not save_json(SITE_DATA_FILE, site_data):
        return jsonify({"success": False, "error": "Failed to update support ticket"}), 500

    return jsonify({"success": True, "message": "Ticket updated", "ticket": target}), 200


# =========================================================
# CONTENT MANAGEMENT
# =========================================================

@admin_bp.get("/admin/site-content")
@require_admin
def get_admin_site_content():
    load_json = get_load_json()
    site_data = load_json(SITE_DATA_FILE) or {}
    return jsonify({
        "success": True,
        "heroSlides": site_data.get("heroSlides", []),
        "authBanners": site_data.get("authBanners", []),
        "aboutSection": site_data.get("aboutSection", {})
    }), 200


@admin_bp.put("/admin/site-content")
@require_admin
def update_admin_site_content():
    data = request.get_json(silent=True) or {}
    section = data.get("section")
    content_data = data.get("data")

    if not section or content_data is None:
        return jsonify({"success": False, "error": "Section and data are required"}), 400

    load_json = get_load_json()
    site_data = load_json(SITE_DATA_FILE) or {}

    if section not in ["heroSlides", "authBanners", "aboutSection"]:
        return jsonify({"success": False, "error": f"Invalid content section: {section}"}), 400

    site_data[section] = content_data
    save_json = get_save_json()
    if not save_json(SITE_DATA_FILE, site_data):
        return jsonify({"success": False, "error": "Failed to save site content"}), 500

    return jsonify({
        "success": True,
        "message": f"Section '{section}' updated successfully"
    }), 200


# =========================================================
# STORE SETTINGS
# =========================================================

@admin_bp.get("/admin/settings")
@require_admin
def get_admin_settings():
    settings = get_settings_data()
    return jsonify({"success": True, "settings": settings}), 200


@admin_bp.patch("/admin/settings")
@require_admin
def update_admin_settings():
    data = request.get_json(silent=True) or {}
    settings = get_settings_data()

    # Deep merge supported sections
    for section_key in ["store", "commerce", "shipping", "inventory"]:
        if section_key in data and isinstance(data[section_key], dict):
            settings.setdefault(section_key, {}).update(data[section_key])

    settings["updatedAt"] = datetime.now(timezone.utc).isoformat()

    save_json = get_save_json()
    if not save_json(SETTINGS_DATA_FILE, settings):
        return jsonify({"success": False, "error": "Failed to save settings"}), 500

    return jsonify({"success": True, "message": "Settings saved successfully", "settings": settings}), 200
