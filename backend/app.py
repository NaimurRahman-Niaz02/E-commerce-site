from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import json
from pathlib import Path
import uuid


# =========================================================
# APP CONFIGURATION
# =========================================================

app = Flask(__name__)
CORS( app, origins=["http://localhost:3000"])

BASE_DIR = Path(__file__).resolve().parent

DATA_DIR = BASE_DIR / "data"
JSON_DIR = DATA_DIR / "json"
IMAGE_DIR = DATA_DIR / "images"

SITE_DATA_FILE = JSON_DIR / "siteData.json"
PRODUCT_DATA_FILE = JSON_DIR / "productData.json"
USER_DATA_FILE = JSON_DIR / "userData.json"


# =========================================================
# JSON HELPERS
# =========================================================

def load_json(file_path):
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


@app.get("/api/products/<product_id>")
def get_product(product_id):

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

    return jsonify(product)


def get_homepage_product(product):

    sales_metrics = product.get("salesMetrics", {})
    flash_deal = sales_metrics.get("flashDeal", {})
    reviews = product.get("reviews", {})
    price = product.get("price", {})
    badge = product.get("badge", {})

    sold = flash_deal.get("sold", 0)
    total = flash_deal.get("total", 0)

    sales_percentage = 0

    if total > 0:
        sales_percentage = round((sold / total) * 100)


    return {
        "id": product.get("id"),
        "title": product.get("title"),
        "name": product.get("name"),
        "brandPill": product.get("brandPill"),
        "mainImage": product.get("mainImage"),
        "badgeText": badge.get("text"),
        "badgeType": badge.get("type"),
        "cardSpecs": product.get("cardSpecs", []),
        "currentPrice": price.get("current"),
        "oldPrice": price.get("old"),
        "discount": price.get("discount"),
        "salesPercentage": sales_percentage,
        "remaining": flash_deal.get("remaining", 0),
        "soldThisMonth": sales_metrics.get("unitsSoldThisMonth", 0),
        "reviewScore": reviews.get("score", 0),
        "reviewCount": reviews.get("count", 0)
    }


def get_homepage_best_seller(product):

    sales_metrics = product.get("salesMetrics", {})
    flash_deal = sales_metrics.get("flashDeal", {})
    price = product.get("price", {})

    sold = flash_deal.get("sold", 0)
    total = flash_deal.get("total", 0)

    sales_percentage = 0

    if total > 0:
        sales_percentage = round((sold / total) * 100)


    return {
        "id": product.get("id"),
        "title": product.get("title"),
        "name": product.get("name"),
        "mainImage": product.get("mainImage"),
        "currentPrice": price.get("current"),
        "oldPrice": price.get("old"),
        "salesPercentage": sales_percentage,
        "remaining": flash_deal.get("remaining", 0),
        "soldThisMonth": sales_metrics.get("unitsSoldThisMonth", 0)
    }


def get_homepage_top_rated(product):

    reviews = product.get("reviews", {})
    price = product.get("price", {})

    return {
        "id": product.get("id"),
        "title": product.get("title"),
        "name": product.get("name"),
        "mainImage": product.get("mainImage"),
        "currentPrice": price.get("current"),
        "oldPrice": price.get("old"),
        "reviewScore": reviews.get("score", 0),
        "reviewCount": reviews.get("count", 0)
    }

@app.get("/api/homepage/products")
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


    product_group_1_ids = [
        "lap-001",
        "lap-002",
        "lap-003",
        "lap-004",
        "lap-005",
        "lap-006",
        "lap-007",
        "lap-008",
        "lap-009"
    ]

    product_group_2_ids = [
        "lap-010",
        "lap-011",
        "lap-012",
        "lap-013",
        "lap-014",
        "lap-015",
        "lap-016",
        "lap-017",
        "lap-018"
    ]

    best_seller_ids = [
        "lap-019",
        "lap-020",
        "lap-021",
        "lap-022"
    ]

    top_rated_ids = [
        "lap-008",
        "lap-009",
        "lap-010",
        "lap-011"
    ]


    group_1 = [
        get_homepage_product(product_map[product_id])
        for product_id in product_group_1_ids
        if product_id in product_map
    ]

    group_2 = [
        get_homepage_product(product_map[product_id])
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


# =========================================================
# USERS
# =========================================================


# =========================================================
# CREATE USER
# =========================================================

@app.post("/api/users")
def create_user():

    users = get_users()
    if users is None:
        return error_response(
            "Unable to load user data",
            500
        )

    body = request.get_json(silent=True) or {}

    # -----------------------------------------------------
    # REQUIRED DATA
    # -----------------------------------------------------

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

    # -----------------------------------------------------
    # CHECK DUPLICATE EMAIL
    # -----------------------------------------------------

    # for user in users:

    #     existing_profile = user.get( "profile", {} )

    #     existing_email = existing_profile.get( "email" )
    #     if existing_email and existing_email.lower() == email.lower():
    #         return error_response( "A user with this email already exists", 409 )

    # -----------------------------------------------------
    # CREATE USER ID
    # -----------------------------------------------------

    # user_id = f"usr_{uuid.uuid4().hex[:12]}"

    # -----------------------------------------------------
    # CREATE USER
    # -----------------------------------------------------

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

    # -----------------------------------------------------
    # ADD USER
    # -----------------------------------------------------

    users.append(new_user)

    # -----------------------------------------------------
    # SAVE
    # -----------------------------------------------------

    if not save_json(
        USER_DATA_FILE,
        users
    ):
        return error_response(
            "Unable to save user data",
            500
        )

    # -----------------------------------------------------
    # RESPONSE
    # -----------------------------------------------------

    return jsonify({
        "user": new_user
    }), 201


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

    return jsonify(user)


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
def remove_from_wishlist(
    user_id,
    product_id
):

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


# =========================================================
# CHECK WISHLIST / CART STATUS
# =========================================================

@app.get("/api/users/<user_id>/wishlist-cart-status/<product_id>")
def get_wishlist_cart_status(
    user_id,
    product_id
):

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
def update_cart_quantity(
    user_id,
    product_id
):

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
def remove_from_cart(
    user_id,
    product_id
):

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


@app.post(
    "/api/users/<user_id>/cart/<product_id>/move-to-wishlist"
)
def move_cart_item_to_wishlist(
    user_id,
    product_id
):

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


@app.patch(
    "/api/users/<user_id>/addresses/<address_id>"
)
def update_address(
    user_id,
    address_id
):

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


@app.patch(
    "/api/users/<user_id>/addresses/<address_id>/default"
)
def set_default_address(
    user_id,
    address_id
):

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


@app.delete(
    "/api/users/<user_id>/addresses/<address_id>"
)
def delete_address(
    user_id,
    address_id
):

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

@app.get(
    "/api/users/<user_id>/payment-methods"
)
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


@app.post(
    "/api/users/<user_id>/payment-methods"
)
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


@app.patch(
    "/api/users/<user_id>/payment-methods/<payment_method_id>/default"
)
def set_default_payment_method(
    user_id,
    payment_method_id
):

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


@app.delete(
    "/api/users/<user_id>/payment-methods/<payment_method_id>"
)
def delete_payment_method(
    user_id,
    payment_method_id
):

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
# RUN SERVER
# =========================================================

if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )