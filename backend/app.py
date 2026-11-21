import os
import json
import uuid
import random
import threading
from pathlib import Path
from datetime import datetime

from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS


# =========================================================
# APP CONFIGURATION
# =========================================================

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True, allow_headers=["Content-Type", "Authorization"])

BASE_DIR = Path(__file__).resolve().parent

DATA_DIR = BASE_DIR / "data"
JSON_DIR = DATA_DIR / "json"
IMAGE_DIR = DATA_DIR / "images"

SITE_DATA_FILE = JSON_DIR / "siteData.json"
PRODUCT_DATA_FILE = JSON_DIR / "productData.json"
USER_DATA_FILE = JSON_DIR / "userData.json"
COUPONS_DATA_FILE = JSON_DIR / "coupons.json"
SETTINGS_DATA_FILE = JSON_DIR / "settings.json"

_file_lock = threading.RLock()


# =========================================================
# JSON HELPERS
# =========================================================

def load_json(file_path):
    with _file_lock:
        try:
            with open(file_path, "r", encoding="utf-8") as file:
                return json.load(file)

        except FileNotFoundError:
            print(f"FILE NOT FOUND: {file_path}")
            return None

        except json.JSONDecodeError as error:
            print(f"INVALID JSON: {file_path}")
            print(error)
            return None

        except Exception as error:
            print(f"ERROR READING JSON: {file_path}")
            print(error)
            return None


def save_json(file_path, data):
    with _file_lock:
        try:
            temp_file = file_path.with_suffix(".tmp")

            with open(temp_file, "w", encoding="utf-8") as file:
                json.dump(
                    data,
                    file,
                    indent=4,
                    ensure_ascii=False
                )

            temp_file.replace(file_path)

            return True

        except Exception as error:
            print(f"ERROR SAVING JSON: {file_path}")
            print(error)

            return False


# =========================================================
# COLLECTION HELPERS
# =========================================================

def get_users():
    data = load_json(USER_DATA_FILE)

    if data is None:
        return None

    # Supports:
    # [
    #   {...},
    #   {...}
    # ]
    if isinstance(data, list):
        return data

    # Supports:
    # {
    #   "users": [...]
    # }
    if isinstance(data, dict):
        if isinstance(data.get("users"), list):
            return data["users"]

        if isinstance(data.get("userData"), list):
            return data["userData"]

    return []


def get_products():
    data = load_json(PRODUCT_DATA_FILE)

    if data is None:
        return None

    # Supports:
    # [
    #   {...},
    #   {...}
    # ]
    if isinstance(data, list):
        return data

    # Supports:
    # {
    #   "products": [...]
    # }
    if isinstance(data, dict):
        if isinstance(data.get("products"), list):
            return data["products"]

        if isinstance(data.get("productData"), list):
            return data["productData"]

    return []


def find_user(users, user_id):
    for user in users:

        if str(user.get("id")) == str(user_id):
            return user

    return None


def find_product(products, product_id):
    for product in products:

        if str(product.get("id")) == str(product_id):
            return product

    return None


# =========================================================
# COMMON RESPONSE HELPERS
# =========================================================

def error_response(message, status_code=400):
    return jsonify({
        "message": message
    }), status_code


def user_not_found_response():
    return error_response(
        "User not found",
        404
    )


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/api/health")
def health_check():

    return jsonify({
        "success": True,
        "message": "LUMEN backend is running"
    })


# =========================================================
# IMAGE SERVING
# =========================================================

@app.get("/images/<path:filename>")
def serve_image(filename):

    return send_from_directory(
        IMAGE_DIR,
        filename
    )








# =========================================================
# PRODUCTS
# =========================================================

@app.get("/api/products")
def get_products_route():

    products = get_products()

    if products is None:
        return error_response(
            "Unable to load product data",
            500
        )

    return jsonify(products)


def get_card_product(product):

    sales_metrics = product.get("salesMetrics", {})
    flash_deal = sales_metrics.get("flashDeal", {})
    reviews = product.get("review") or product.get("reviews", {})
    price = product.get("pricing") or product.get("price", {})
    badge = product.get("badge", {})
    media = product.get("media", {})
    stock = product.get("stock", {})
    monthly_sales = stock.get("monthlySales", {})
    specs_obj = product.get("specifications", {})

    sold = flash_deal.get("sold", monthly_sales.get("sold", 0))
    total = flash_deal.get("total", monthly_sales.get("total", 0))

    sales_percentage = 0
    if total > 0:
        sales_percentage = round((sold / total) * 100)

    brand_pill = product.get("brand") or product.get("brandPill")
    main_image = media.get("mainImage") or product.get("mainImage")
    card_specs = specs_obj.get("cardSpecs") or product.get("cardSpecs", [])
    title = product.get("name") or product.get("title")
    name = product.get("slug") or product.get("name")

    remaining = flash_deal.get("remaining", stock.get("quantity", 0))
    sold_month = sales_metrics.get("unitsSoldThisMonth", monthly_sales.get("sold", 0))

    # discount string format (e.g. "-10%" or number)
    discount_val = price.get("discount", 0)
    discount_str = f"-{discount_val}%" if isinstance(discount_val, int) and discount_val > 0 else str(discount_val)

    return {
        "id": product.get("id"),
        "title": title,
        "name": name,
        "brandPill": brand_pill,
        "brand": brand_pill,
        "category": product.get("category"),
        "subCategory": product.get("subCategory"),
        "mainImage": main_image,
        "badgeText": badge.get("text") if isinstance(badge, dict) else None,
        "badgeType": badge.get("type") if isinstance(badge, dict) else None,
        "cardSpecs": card_specs,
        "currentPrice": price.get("current"),
        "oldPrice": price.get("old"),
        "discount": discount_str,
        "salesPercentage": sales_percentage,
        "remaining": remaining,
        "stock": stock.get("status"),
        "soldThisMonth": sold_month,
        "reviewScore": reviews.get("score", 0),
        "reviewCount": reviews.get("count", 0),
        "warranty": product.get("warranty"),
        "guarantee": product.get("guarantee"),
        "gurrenty": product.get("gurrenty") or product.get("guarantee")
    }


def get_details_product(product):
    
    price = product.get("pricing") or product.get("price", {})
    badge = product.get("badge", {})
    description = product.get("description", {})
    reviews = product.get("review") or product.get("reviews", {})
    media = product.get("media", {})
    specs_obj = product.get("specifications", {})
    compat = product.get("compatibility", {})

    bars = reviews.get("distribution") or reviews.get("bars", [])
    review_data = {
        "score": reviews.get("score", 0),
        "count": reviews.get("count", 0),
        "bars": bars,
        "distribution": bars,
        "list": reviews.get("list", [])
    }

    raw_variants = product.get("variants", [])
    if isinstance(raw_variants, dict):
        variant_list = raw_variants.get("variant", [])
    else:
        variant_list = raw_variants

    if isinstance(compat, list):
        raw_checks = compat
    elif isinstance(compat, dict):
        raw_checks = compat.get("checks", [])
    else:
        raw_checks = product.get("compatibilityChecks", [])
    
    normalized_checks = [
        {
            "icon": c.get("type", c.get("icon", "check")),
            "type": c.get("type", c.get("icon", "check")),
            "text": c.get("text", "")
        }
        for c in raw_checks
    ]

    raw_faq = product.get("faq", [])
    normalized_faq = [
        {
            "q": item.get("question", item.get("q", "")),
            "a": item.get("answer", item.get("a", "")),
            "question": item.get("question", item.get("q", "")),
            "answer": item.get("answer", item.get("a", ""))
        }
        for item in raw_faq
    ]

    title = product.get("name") or product.get("title")
    name = product.get("slug") or product.get("name")
    brand_pill = product.get("brand") or product.get("brandPill")
    main_image = media.get("mainImage") or product.get("mainImage")
    thumbnails = media.get("thumbnails") or product.get("thumbnails", [])
    quick_overview = specs_obj.get("quickOverview") or product.get("quickOverview", [])
    specs = specs_obj.get("specs") or product.get("specs", [])

    discount_val = price.get("discount", 0)
    discount_str = f"-{discount_val}%" if isinstance(discount_val, int) and discount_val > 0 else str(discount_val)

    stock = product.get("stock", {})
    card_specs = specs_obj.get("cardSpecs") or product.get("cardSpecs", [])

    return {
        "id": product.get("id"),
        "title": title,
        "name": name,
        "sku": product.get("sku"),
        "brandPill": brand_pill,
        "brand": brand_pill,
        "category": product.get("category"),
        "subCategory": product.get("subCategory"),
        "cardSpecs": card_specs,
        "stock": stock.get("status"),
        "stockStatus": stock.get("status"),
        "warehouseReady": stock.get("warehouseReady", True),

        "mainImage": main_image,
        "thumbnails": thumbnails,
        "badge": {
            "text": badge.get("text"),
            "type": badge.get("type")
        } if badge and isinstance(badge, dict) else None,

        "price": {
            "current": price.get("current", 0),
            "old": price.get("old", 0),
            "discount": discount_str
        },
        "pricing": price,
        
        "variants": variant_list,
        "quickOverview": quick_overview,
        
        "specs": specs,
        
        "description": {
            "heading": description.get("heading", ""),
            "paragraphs": description.get("paragraphs", []),
            "boxContents": description.get("boxContents", [])
        },
        "compatibilityChecks": normalized_checks,
        "compatibility": normalized_checks,
        "review": review_data,
        "reviews": review_data,
        "faq": normalized_faq,
        "warranty": product.get("warranty"),
        "guarantee": product.get("guarantee"),
        "gurrenty": product.get("gurrenty") or product.get("guarantee")
    }


def get_homepage_best_seller(product):

    sales_metrics = product.get("salesMetrics", {})
    flash_deal = sales_metrics.get("flashDeal", {})
    price = product.get("pricing") or product.get("price", {})
    media = product.get("media", {})
    stock = product.get("stock", {})
    monthly_sales = stock.get("monthlySales", {})

    sold = flash_deal.get("sold", monthly_sales.get("sold", 0))
    total = flash_deal.get("total", monthly_sales.get("total", 0))

    sales_percentage = 0
    if total > 0:
        sales_percentage = round((sold / total) * 100)

    title = product.get("name") or product.get("title")
    name = product.get("slug") or product.get("name")
    main_image = media.get("mainImage") or product.get("mainImage")
    remaining = flash_deal.get("remaining", stock.get("quantity", 0))
    sold_month = sales_metrics.get("unitsSoldThisMonth", monthly_sales.get("sold", 0))

    return {
        "id": product.get("id"),
        "title": title,
        "name": name,
        "mainImage": main_image,
        "currentPrice": price.get("current"),
        "oldPrice": price.get("old"),
        "salesPercentage": sales_percentage,
        "remaining": remaining,
        "soldThisMonth": sold_month
    }


def get_homepage_top_rated(product):

    reviews = product.get("review") or product.get("reviews", {})
    price = product.get("pricing") or product.get("price", {})
    media = product.get("media", {})

    title = product.get("name") or product.get("title")
    name = product.get("slug") or product.get("name")
    main_image = media.get("mainImage") or product.get("mainImage")

    return {
        "id": product.get("id"),
        "title": title,
        "name": name,
        "mainImage": main_image,
        "currentPrice": price.get("current"),
        "oldPrice": price.get("old"),
        "reviewScore": reviews.get("score", 0),
        "reviewCount": reviews.get("count", 0)
    }


@app.get("/api/products/<product_id>")
def get_product(product_id):

    products = get_products()

    if products is None:
        return error_response(
            "Unable to load product data",
            500
        )

    product = find_product( products, product_id )

    if product is None:
        return error_response(
            "Product not found",
            404
        )

    formatted_product = get_details_product(product)

    return jsonify(formatted_product)


@app.get("/api/products/homepage-products")
def get_homepage_products():

    products = get_products()

    if products is None:
        return error_response(
            "Unable to load product data",
            500
        )

    product_map = {
        product.get("id"): product
        for product in products
    }


    product_group_1_ids = [ "lap-001", "dt-g-001", "comp-gpu-001", "mon-g-001", "acc-kb-001", "comp-cpu-001", "lap-006", "sb-ssd-001", "net-rt-001" ]
    product_group_2_ids = [ "dt-g-002", "comp-gpu-002", "mon-g-002", "acc-ms-001", "lap-002", "comp-cpu-003", "acc-hs-001", "comp-mb-001", "prn-001" ]
    best_seller_ids = [ "comp-gpu-001", "dt-g-001", "mon-g-001", "acc-kb-001" ]
    top_rated_ids = [ "lap-001", "dt-g-002", "comp-cpu-003", "acc-ms-001" ]


    group_1 = [
        get_card_product(product_map[product_id])
        for product_id in product_group_1_ids
        if product_id in product_map
    ]

    group_2 = [
        get_card_product(product_map[product_id])
        for product_id in product_group_2_ids
        if product_id in product_map
    ]

    best_sellers = [
        get_homepage_best_seller(product_map[product_id])
        for product_id in best_seller_ids
        if product_id in product_map
    ]

    top_rated = [
        get_homepage_top_rated(product_map[product_id])
        for product_id in top_rated_ids
        if product_id in product_map
    ]


    return jsonify({
        "products": {
            "group1": group_1,
            "group2": group_2
        },
        "bestSellers": best_sellers,
        "topRated": top_rated
    })


@app.get("/api/products/shoppage-products")
def get_shoppage_products():

    products = get_products()

    if products is None:
        return error_response(
            "Unable to load product data",
            500
        )

    shop_products = [
        get_card_product(product)
        for product in products
    ]

    return jsonify( shop_products )


@app.get("/api/products/<product_id>/similar")
def get_similar_products(product_id):
    products = get_products()

    if products is None:
        return jsonify({"success": False, "error": "Unable to load product data"}), 500

    product_map = { p.get("id"): p for p in products }
    target_product = product_map.get(product_id)

    if target_product:
        target_cat = target_product.get("category")
        same_cat = [p for p in products if p.get("category") == target_cat and p.get("id") != product_id]
        if len(same_cat) >= 5:
            similar_ids = [p.get("id") for p in same_cat[:5]]
        else:
            other_ids = [p.get("id") for p in products if p.get("id") != product_id and p.get("id") not in [s.get("id") for s in same_cat]]
            similar_ids = [p.get("id") for p in same_cat] + other_ids[:(5 - len(same_cat))]
    else:
        similar_ids = [p.get("id") for p in products if p.get("id") != product_id][:5]

    similar_products_data = [
        get_card_product(product_map[pid])
        for pid in similar_ids
        if pid in product_map
    ]

    return jsonify({
        "success": True,
        "products": similar_products_data
    })


@app.post("/api/products/<product_id>/reviews")
def add_product_review(product_id):

    data = request.json
    user_id = data.get("userId")
    stars = data.get("stars", 5)
    title = data.get("title")
    description = data.get("description")

    if not user_id or not title or not description:
        return jsonify({"success": False, "error": "Missing required fields"}), 400

    products = get_products()
    product = find_product(products, product_id)
    if not product:
        return jsonify({"success": False, "error": "Product not found"}), 404

    users = get_users()
    user = find_user(users, user_id)
    userProfile = user.get("profile", {})
    if not user:
        return jsonify({"success": False, "error": "User not found"}), 404


    new_review_id = f"rev-{product_id}-{uuid.uuid4().hex[:6]}"
    current_date = datetime.now().strftime("%b %-d, %Y") 
    reviewer_name = userProfile.get("firstName", '') + ' ' + userProfile.get("lastName", '')
    new_review = {
        "id": new_review_id,
        "reviewerName": reviewer_name,
        "reviewerId": user_id,
        "date": current_date,
        "stars": stars,
        "title": title,
        "description": description
    }

    reviews_data = product.get("reviews", {})
    if "list" not in reviews_data:
        reviews_data["list"] = []


    reviews_data["list"].insert(0, new_review) 
    reviews_data["count"] = reviews_data.get("count", 0) + 1
    bars_list = reviews_data.get("distribution") if "distribution" in reviews_data else reviews_data.get("bars", [])
    for bar in bars_list:
        if bar["stars"] == stars:
            bar["count"] += 1
            break
    total_stars = sum([bar["stars"] * bar["count"] for bar in bars_list])
    if reviews_data["count"] > 0:
        reviews_data["score"] = round(total_stars / reviews_data["count"], 1)
    product["reviews"] = reviews_data


    if "reviewsSummary" not in user:
        user["reviewsSummary"] = []
    user["reviewsSummary"].append({
        "productId": product_id,
        "reviewId": new_review_id
    })


    save_successful = save_json(USER_DATA_FILE, users)
    if not save_successful:
            return jsonify({"success": False, "error": "Failed to save user data"}), 500
    save_successful = save_json(PRODUCT_DATA_FILE, products)
    if not save_successful:
         return jsonify({"success": False, "error": "Failed to save product data"}), 500


    formatted_product = get_details_product(product)
    return jsonify({"success": True, "product": formatted_product})


@app.post("/api/products/<product_id>/faq")
def add_product_faq(product_id):
    data = request.json
    question = data.get("question")
    if not question:
        return jsonify({"success": False, "error": "Question is required"}), 400


    products = get_products()
    product = find_product(products, product_id)
    if not product:
        return jsonify({"success": False, "error": "Product not found"}), 404

    new_faq = {
        "question": question,
        "answer": "Thanks for asking! Our team will answer this question shortly.",
        "q": question,
        "a": "Thanks for asking! Our team will answer this question shortly."
    }

    if "faq" not in product:
        product["faq"] = []
    product["faq"].insert(0, new_faq)

    formatted_product = get_details_product(product)
    return jsonify({"success": True, "product": formatted_product})







# =========================================================
# USERS
# =========================================================

@app.get("/api/users/account-exists")
def check_account_exists():

    users = get_users()
    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    email = request.args.get("email")
    if not email:
        return error_response("email is required")

    account_exists = any(
        user.get("profile", {}).get("email", "").lower() == email.lower()
        for user in users
    )

    return jsonify({
        "exists": account_exists
    }), 200


@app.post("/api/users")
def create_user():

    users = get_users()
    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    body = request.get_json(silent=True) or {}
    profile = body.get("profile", {})
    user_id = body.get("firebaseUid")

    first_name = profile.get("firstName")
    last_name = profile.get("lastName")
    email = profile.get("email")

    if not first_name:
        return error_response( "firstName is required" )
    if not last_name:
        return error_response( "lastName is required" )
    if not email:
        return error_response(  "email is required" )


    new_user = {
        "id": user_id,
        "accountStatus": "active",
        "profile": {
            "firstName": first_name,
            "lastName": last_name,
            "email": email,
            "phone": "",
            "avatarInitials": ( f"{first_name[:1]}{last_name[:1]}" ).upper(),
            "avatarUrl": "",
            "joinedDate": ""
        },
        "security": {
            "twoFactorEnabled": False,
            "lastPasswordChange": "",
            "activeSessions": []
        },
        "preferences": {
            "currency": "USD",
            "marketingEmails": False,
            "orderUpdatesSms": False,
            "theme": "light"
        },
        "addresses": [],
        "paymentMethods": [],
        "wishlist": [],
        "cartList": [],
        "recentOrdersSummary": [],
        "reviewsSummary": [],
        "notifications": []
    }


    users.append(new_user)
    if not save_json( USER_DATA_FILE, users ):
        return error_response(
            "Unable to save user data",
            500
        )


    return jsonify({
        "user": new_user
    }), 201


@app.route("/api/users/<user_id>/profile", methods=["PATCH", "PUT"])
def update_user_profile(user_id):
    users = get_users()
    if users is None:
        return error_response("Unable to load user data", 500)

    user = find_user(users, user_id)
    if user is None:
        return user_not_found_response()

    body = request.get_json(silent=True) or {}
    profile = user.setdefault("profile", {})

    if "firstName" in body:
        profile["firstName"] = str(body["firstName"]).strip()
    if "lastName" in body:
        profile["lastName"] = str(body["lastName"]).strip()
    if "phone" in body:
        profile["phone"] = str(body["phone"]).strip()

    # Recalculate avatar initials if names updated
    fn = profile.get("firstName", "")
    ln = profile.get("lastName", "")
    initials = ""
    if fn:
        initials += fn[0].upper()
    if ln:
        initials += ln[0].upper()
    if initials:
        profile["avatarInitials"] = initials

    if not save_json(USER_DATA_FILE, users):
        return error_response("Unable to save user profile", 500)

    return jsonify({
        "success": True,
        "user": user,
        "profile": profile
    })


@app.get("/api/users/<user_id>")
def get_user(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    # Enrich reviewsSummary with product details and review information
    products = get_products() or []
    prod_map = {p.get("id"): p for p in products}

    enriched_user = dict(user)
    enriched_reviews = []
    for r in user.get("reviewsSummary", []):
        p_id = r.get("productId")
        r_id = r.get("reviewId")
        prod = prod_map.get(p_id)
        if prod:
            reviews_list = prod.get("reviews", {}).get("list", [])
            matched_rev = next((x for x in reviews_list if str(x.get("id")) == str(r_id)), None)
            item = dict(r)
            full_title = prod.get("name") or prod.get("title", "")
            item["productTitle"] = full_title
            item["productName"] = full_title
            item["slug"] = prod.get("slug") or prod.get("name", "")
            item["productImage"] = prod.get("media", {}).get("mainImage") or prod.get("mainImage", "")
            item["brand"] = prod.get("brand", "")
            item["category"] = prod.get("category", "")
            if matched_rev:
                item["title"] = matched_rev.get("title", "")
                item["description"] = matched_rev.get("description", "")
                item["stars"] = matched_rev.get("stars", 5)
                item["date"] = matched_rev.get("date", "")
            enriched_reviews.append(item)
        else:
            enriched_reviews.append(r)
    enriched_user["reviewsSummary"] = enriched_reviews

    return jsonify(enriched_user)


# =========================================================
# CHECK WISHLIST / CART STATUS
# =========================================================

@app.get("/api/users/<user_id>/wishlist-cart-status/<product_id>")
def get_wishlist_cart_status(user_id, product_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    wishlist = user.get(
        "wishlist",
        []
    )

    cart_list = user.get(
        "cartList",
        []
    )

    wishlist_status = any(
        str(item) == str(product_id)
        for item in wishlist
    )

    cart_data = None

    for item in cart_list:

        if str(item.get("id")) == str(product_id):
            cart_data = item
            break

    return jsonify({
        "wishlistStatus": wishlist_status,
        "cartStatus": cart_data is not None,
        "cartData": cart_data
    })

# =========================================================
# WISHLIST
# =========================================================

@app.get("/api/users/<user_id>/wishlist")
def get_wishlist(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    return jsonify({
        "wishlist": user.get("wishlist", [])
    })


@app.post("/api/users/<user_id>/wishlist")
def add_to_wishlist(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    body = request.get_json(silent=True) or {}

    product_id = body.get("productId")

    if product_id is None:
        return error_response(
            "productId is required"
        )

    products = get_products()

    if products is None:
        return error_response(
            "Unable to load product data",
            500
        )

    product = find_product(
        products,
        product_id
    )

    if product is None:
        return error_response(
            "Product not found",
            404
        )

    wishlist = user.setdefault(
        "wishlist",
        []
    )

    # Prevent duplicate wishlist items
    if product_id not in wishlist:

        wishlist.append(product_id)

        if not save_json(
            USER_DATA_FILE,
            users
        ):
            return error_response(
                "Unable to save user data",
                500
            )

    return jsonify({
        "user": user
    })


@app.delete("/api/users/<user_id>/wishlist/<product_id>")
def remove_from_wishlist(user_id, product_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    wishlist = user.get(
        "wishlist",
        []
    )

    user["wishlist"] = [
        item
        for item in wishlist
        if str(item) != str(product_id)
    ]

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


@app.post("/api/users/<user_id>/wishlist/move-to-cart")
def move_wishlist_to_cart(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    wishlist = user.get(
        "wishlist",
        []
    )

    cart_list = user.setdefault(
        "cartList",
        []
    )

    existing_cart_ids = {
        str(item.get("id"))
        for item in cart_list
    }

    for product_id in wishlist:

        if str(product_id) in existing_cart_ids:
            continue

        cart_list.append({
            "id": product_id,
            "quantity": 1,
            "variant": []
        })

    user["wishlist"] = []

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


@app.delete("/api/users/<user_id>/wishlist")
def clear_wishlist(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    user["wishlist"] = []

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


# =========================================================
# CART
# =========================================================

@app.get("/api/users/<user_id>/cart")
def get_cart(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    return jsonify({
        "cartList": user.get(
            "cartList",
            []
        )
    })


@app.post("/api/users/<user_id>/cart")
def add_to_cart(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    body = request.get_json(
        silent=True
    ) or {}

    product_id = body.get(
        "productId"
    )

    quantity = body.get(
        "quantity",
        1
    )

    variant = body.get(
        "variant",
        []
    )

    if product_id is None:
        return error_response(
            "productId is required"
        )

    products = get_products()

    if products is None:
        return error_response(
            "Unable to load product data",
            500
        )

    product = find_product(
        products,
        product_id
    )

    if product is None:
        return error_response(
            "Product not found",
            404
        )

    try:
        quantity = int(quantity)
    except (TypeError, ValueError):
        return error_response(
            "Quantity must be a number"
        )

    if quantity < 1:
        return error_response(
            "Quantity must be at least 1"
        )

    cart_list = user.setdefault(
        "cartList",
        []
    )

    existing_item = None

    for item in cart_list:

        if str(item.get("id")) == str(product_id):
            existing_item = item
            break

    if existing_item:

        existing_item["quantity"] = quantity

        if variant is not None:
            existing_item["variant"] = variant

    else:

        cart_list.append({
            "id": product_id,
            "quantity": quantity,
            "variant": variant
        })

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


@app.patch("/api/users/<user_id>/cart/<product_id>")
def update_cart_quantity(user_id, product_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    body = request.get_json(
        silent=True
    ) or {}

    quantity = body.get(
        "quantity"
    )

    if quantity is None:
        return error_response(
            "quantity is required"
        )

    try:
        quantity = int(quantity)
    except (TypeError, ValueError):
        return error_response(
            "Quantity must be a number"
        )

    if quantity < 1:
        return error_response(
            "Quantity must be at least 1"
        )

    cart_list = user.get(
        "cartList",
        []
    )

    item_found = False

    for item in cart_list:

        if str(item.get("id")) == str(product_id):

            item["quantity"] = quantity
            item_found = True
            break

    if not item_found:
        return error_response(
            "Cart item not found",
            404
        )

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


@app.delete("/api/users/<user_id>/cart/<product_id>")
def remove_from_cart(user_id, product_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    cart_list = user.get(
        "cartList",
        []
    )

    user["cartList"] = [
        item
        for item in cart_list
        if str(item.get("id")) != str(product_id)
    ]

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


@app.post("/api/users/<user_id>/cart/<product_id>/move-to-wishlist")
def move_cart_item_to_wishlist(user_id, product_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    cart_list = user.get(
        "cartList",
        []
    )

    wishlist = user.setdefault(
        "wishlist",
        []
    )

    item_exists = any(
        str(item.get("id")) == str(product_id)
        for item in cart_list
    )

    if not item_exists:
        return error_response(
            "Cart item not found",
            404
        )

    if not any(
        str(item) == str(product_id)
        for item in wishlist
    ):
        wishlist.append(product_id)

    user["cartList"] = [
        item
        for item in cart_list
        if str(item.get("id")) != str(product_id)
    ]

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


@app.delete("/api/users/<user_id>/cart")
def clear_cart(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    user["cartList"] = []

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


# =========================================================
# ADDRESSES
# =========================================================

@app.get("/api/users/<user_id>/addresses")
def get_addresses(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    return jsonify({
        "addresses": user.get(
            "addresses",
            []
        )
    })


@app.post("/api/users/<user_id>/addresses")
def add_address(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    body = request.get_json(
        silent=True
    ) or {}

    if not body:
        return error_response(
            "Address data is required"
        )

    addresses = user.setdefault(
        "addresses",
        []
    )

    new_address = dict(body)

    if not new_address.get("id"):
        new_address["id"] = str(
            uuid.uuid4()
        )

    requested_default = bool(
        new_address.get(
            "isDefault",
            False
        )
    )

    # First address automatically becomes default
    if not addresses:
        requested_default = True

    if requested_default:

        for address in addresses:
            address["isDefault"] = False

        new_address["isDefault"] = True

    else:
        new_address["isDefault"] = False

    addresses.append(
        new_address
    )

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user,
        "address": new_address
    })


@app.route("/api/users/<user_id>/addresses/<address_id>", methods=["PATCH", "PUT"])
def update_address(user_id, address_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    body = request.get_json(
        silent=True
    ) or {}

    addresses = user.get(
        "addresses",
        []
    )

    address = None

    for item in addresses:

        if str(item.get("id")) == str(address_id):
            address = item
            break

    if address is None:
        return error_response(
            "Address not found",
            404
        )

    requested_default = body.get(
        "isDefault",
        address.get("isDefault", False)
    )

    for key, value in body.items():
        address[key] = value

    if requested_default:

        for item in addresses:
            item["isDefault"] = (
                str(item.get("id")) == str(address_id)
            )

        address["isDefault"] = True

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user,
        "address": address
    })


@app.patch("/api/users/<user_id>/addresses/<address_id>/default")
def set_default_address(user_id, address_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    addresses = user.get(
        "addresses",
        []
    )

    address_found = False

    for address in addresses:

        if str(address.get("id")) == str(address_id):
            address_found = True

        address["isDefault"] = (
            str(address.get("id")) == str(address_id)
        )

    if not address_found:
        return error_response(
            "Address not found",
            404
        )

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


@app.delete("/api/users/<user_id>/addresses/<address_id>")
def delete_address(user_id, address_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    addresses = user.get(
        "addresses",
        []
    )

    address = None

    for item in addresses:

        if str(item.get("id")) == str(address_id):
            address = item
            break

    if address is None:
        return error_response(
            "Address not found",
            404
        )

    if address.get("isDefault") is True:

        return error_response(
            "Default address cannot be deleted"
        )

    user["addresses"] = [
        item
        for item in addresses
        if str(item.get("id")) != str(address_id)
    ]

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


# =========================================================
# PAYMENT METHODS
# =========================================================

@app.get("/api/users/<user_id>/payment-methods")
def get_payment_methods(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    return jsonify({
        "paymentMethods": user.get(
            "paymentMethods",
            []
        )
    })


@app.post("/api/users/<user_id>/payment-methods")
def add_payment_method(user_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    body = request.get_json(
        silent=True
    ) or {}

    if not body:
        return error_response(
            "Payment method data is required"
        )

    payment_methods = user.setdefault(
        "paymentMethods",
        []
    )

    new_payment_method = dict(body)

    if not new_payment_method.get("id"):
        new_payment_method["id"] = str(
            uuid.uuid4()
        )

    requested_default = bool(
        new_payment_method.get(
            "isDefault",
            False
        )
    )

    # First payment method becomes default
    if not payment_methods:
        requested_default = True

    if requested_default:

        for payment_method in payment_methods:
            payment_method["isDefault"] = False

        new_payment_method["isDefault"] = True

    else:
        new_payment_method["isDefault"] = False

    payment_methods.append(
        new_payment_method
    )

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user,
        "paymentMethod": new_payment_method
    })


@app.patch("/api/users/<user_id>/payment-methods/<payment_method_id>/default")
def set_default_payment_method(user_id, payment_method_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    payment_methods = user.get(
        "paymentMethods",
        []
    )

    payment_method_found = False

    for payment_method in payment_methods:

        if str(payment_method.get("id")) == str(
            payment_method_id
        ):
            payment_method_found = True

        payment_method["isDefault"] = (
            str(payment_method.get("id")) == str(
                payment_method_id
            )
        )

    if not payment_method_found:
        return error_response(
            "Payment method not found",
            404
        )

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


@app.delete("/api/users/<user_id>/payment-methods/<payment_method_id>")
def delete_payment_method(user_id, payment_method_id):

    users = get_users()

    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    user = find_user(
        users,
        user_id
    )

    if user is None:
        return user_not_found_response()

    payment_methods = user.get(
        "paymentMethods",
        []
    )

    payment_method = None

    for item in payment_methods:

        if str(item.get("id")) == str(
            payment_method_id
        ):
            payment_method = item
            break

    if payment_method is None:
        return error_response(
            "Payment method not found",
            404
        )

    if payment_method.get("isDefault") is True:

        return error_response(
            "Default payment method cannot be deleted"
        )

    user["paymentMethods"] = [
        item
        for item in payment_methods
        if str(item.get("id")) != str(
            payment_method_id
        )
    ]

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    return jsonify({
        "user": user
    })


# =========================================================
# NOTIFICATIONS
# =========================================================

@app.route("/api/users/<user_id>/notifications", methods=["PATCH", "PUT"])
def update_user_notifications(user_id):
    users = get_users()
    if users is None:
        return error_response("Unable to load user data", 500)

    user = find_user(users, user_id)
    if user is None:
        return user_not_found_response()

    body = request.get_json(silent=True) or {}
    notifications = user.setdefault("notifications", [])

    if body.get("markAllRead"):
        for notif in notifications:
            notif["isRead"] = True
    elif "notifId" in body:
        notif_id = str(body["notifId"])
        is_read = bool(body.get("isRead", True))
        for notif in notifications:
            if str(notif.get("id")) == notif_id:
                notif["isRead"] = is_read
                break

    if not save_json(USER_DATA_FILE, users):
        return error_response("Unable to save notifications", 500)

    return jsonify({
        "success": True,
        "notifications": notifications
    })


# =========================================================
# ORDERS
# =========================================================

def generate_order_id():

    now = datetime.utcnow()
    random_number = random.randint( 1000, 9999 )
    return (
        f"ORD-"
        f"{now.strftime('%Y%m%d')}-"
        f"{random_number}"
    )

def generate_transaction_id():

    random_number = random.randint( 10000000, 99999999 )
    return f"TXN-{random_number}"

@app.post("/api/users/<user_id>/orders")
def create_order(user_id):

    data = request.get_json()
    if not data:
        return jsonify({
            "success": False,
            "message": "Order data is missing."
        }), 400


    items = data.get("items", [])
    address = data.get("address")
    delivery = data.get("delivery")
    cost = data.get("cost")
    payment = data.get("payment")


    if not items:
        return jsonify({
            "success": False,
            "message": "No order items provided."
        }), 400
    if not address:
        return jsonify({
            "success": False,
            "message": "Shipping address is missing."
        }), 400
    if not delivery:
        return jsonify({
            "success": False,
            "message": "Delivery information is missing."
        }), 400
    if not cost:
        return jsonify({
            "success": False,
            "message": "Order cost is missing."
        }), 400
    if not payment:
        return jsonify({
            "success": False,
            "message": "Payment information is missing."
        }), 400

    
    users = get_users()
    if users is None:
        return jsonify({
            "success": False,
            "message": "Unable to load user data."
        }), 500

    user = find_user(users, user_id)
    if user is None:
        return jsonify({
            "success": False,
            "message": "User not found."
        }), 404


    if "ordersSummary" not in user:
        user["ordersSummary"] = []


    order_id = generate_order_id()
    transaction_id = generate_transaction_id()
    order_date = ( datetime.utcnow().isoformat() + "Z" )


    payment_method = payment.get( "method", "cod" )
    payment_status = payment.get( "status", "pending" )
    payment_data = {
        "method": payment_method,
        "status": payment_status,
        "transaction": transaction_id
    }
    if payment_method == "card":
        card_last4 = ( payment.get("card", {}).get("last4", "") ) # Only store the last four card digits.
        if ( not card_last4 or len(card_last4) != 4 ):
            return jsonify({
                "success": False,
                "message":
                    "Valid card information is required."
            }), 400
        payment_data["card"] = { "last4": card_last4 }


    order = {
        "orderId": order_id,
        "items": items,
        "address": address,
        "delivery": delivery,
        "cost": {
            "subtotal": float( cost.get("subtotal", 0) ),
            "discount": float( cost.get("discount", 0) ),
            "tax": float( cost.get("tax", 0) ),
            "grandTotal": float( cost.get("grandTotal", 0) )
        },
        "payment": payment_data,
        "orderStatus": "processing",
        "orderDate": order_date
    }


    user["ordersSummary"].append( order )
    if not save_json(USER_DATA_FILE, users):
        return jsonify({
            "success": False,
            "message": "Unable to save order."
        }), 500


    return jsonify({
        "success": True,
        "message": "Order created successfully.",
        "order": order
    }), 201






# =========================================================
# SITE DATA
# =========================================================

@app.get("/api/site-data")
def get_site_data():

    site_data = load_json(SITE_DATA_FILE)

    if site_data is None:
        return error_response(
            "Unable to load site data",
            500
        )

    return jsonify(site_data)


# =========================================================
# AUTH BANNERS
# =========================================================

@app.get("/api/site-data/auth-banners")
def get_auth_banners():

    site_data = load_json(SITE_DATA_FILE)

    if site_data is None:
        return error_response(
            "Unable to load site data",
            500
        )

    return jsonify({
        "authBanners": site_data.get("authBanners", [])
    })


# =========================================================
# HERO SLIDES
# =========================================================

@app.get("/api/site-data/hero-slides")
def get_hero_slides():

    site_data = load_json(SITE_DATA_FILE)

    if site_data is None:
        return error_response(
            "Unable to load site data",
            500
        )

    return jsonify({
        "success": True,
        "heroSlides": site_data.get("heroSlides", [])
    })


# =========================================================
# ABOUT SECTION
# =========================================================

@app.get("/api/site-data/about")
def get_about_section():
    site_data = load_json(SITE_DATA_FILE)

    if site_data is None:
        return error_response(
            "Unable to load site data",
            500
        )

    return jsonify({
        "success": True,
        "aboutSection": site_data.get("aboutSection", {})
    })


# =========================================================
# USER SUPPORT
# =========================================================

@app.post("/api/user-support")
def create_user_support_ticket():
    site_data = load_json(SITE_DATA_FILE)

    if site_data is None:
        return error_response(
            "Unable to load site data",
            500
        )

    if "userSupport" not in site_data:
        site_data["userSupport"] = []

    body = request.get_json(silent=True) or {}

    topic = body.get("topic", "").strip()
    message = body.get("message", "").strip()
    order_number = body.get("orderNumber", "").strip()
    user_id = body.get("userId", "").strip()
    user_email = body.get("userEmail", "").strip()
    user_name = body.get("userName", "").strip()

    if not message:
        return error_response("Support request message is required", 400)

    import uuid
    from datetime import datetime, timezone

    ticket_id = f"SUP-{uuid.uuid4().hex[:8].upper()}"
    new_ticket = {
        "id": ticket_id,
        "userId": user_id,
        "userName": user_name,
        "userEmail": user_email,
        "topic": topic or "General Hardware Support",
        "orderNumber": order_number,
        "message": message,
        "status": "open",
        "createdAt": datetime.now(timezone.utc).isoformat()
    }

    site_data["userSupport"].append(new_ticket)

    if not save_json(SITE_DATA_FILE, site_data):
        return error_response("Unable to save support ticket", 500)

    return jsonify({
        "success": True,
        "ticket": new_ticket,
        "message": "Support ticket created successfully"
    }), 201


@app.get("/api/user-support")
def get_user_support_tickets():
    site_data = load_json(SITE_DATA_FILE)
    if site_data is None:
        return error_response("Unable to load site data", 500)

    user_id = request.args.get("userId")
    tickets = site_data.get("userSupport", [])
    if user_id:
        tickets = [t for t in tickets if str(t.get("userId")) == str(user_id)]

    return jsonify({
        "success": True,
        "userSupport": tickets
    })


# =========================================================
# ADMIN BLUEPRINT REGISTRATION
# =========================================================

from admin_api import admin_bp
app.register_blueprint(admin_bp, url_prefix="/api")


# =========================================================
# RUN SERVER
# =========================================================

if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
