import sys
import json
from pathlib import Path

# Add backend directory to sys.path
backend_dir = Path(__file__).resolve().parent.parent.parent / "backend"
sys.path.insert(0, str(backend_dir))

from app import app

def run_tests():
    client = app.test_client()
    headers = {"Authorization": "Bearer dev-lumen-admin-secure-token-2026"}

    print("--- 1. Testing GET /api/products ---")
    res = client.get("/api/products")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    products = res.get_json()
    assert len(products) == 203, f"Expected 203 products, got {len(products)}"
    first = products[0]
    assert "fixed" in first and "variable" in first, "Product missing fixed or variable tier"
    print(f"PASS: /api/products returned {len(products)} products, first ID: {first['fixed']['id']}")

    print("\n--- 2. Testing GET /api/products/<id> ---")
    p_id = first["fixed"]["id"]
    res = client.get(f"/api/products/{p_id}")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    detail = res.get_json()
    assert detail["id"] == p_id, f"Expected id {p_id}, got {detail.get('id')}"
    assert "currentPrice" in detail["price"] or "current" in detail["price"], "Missing price"
    assert "variants" in detail, "Missing variants"
    assert "review" in detail, "Missing review"
    assert "fixed" in detail and "variable" in detail, "Missing fixed/variable in detail"
    print(f"PASS: /api/products/{p_id} returned title: {detail['title']}, price: {detail['price']}")

    print("\n--- 3. Testing GET /api/products/homepage-products ---")
    res = client.get("/api/products/homepage-products")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    hp = res.get_json()
    assert "products" in hp and "group1" in hp["products"]
    assert len(hp["products"]["group1"]) > 0
    assert len(hp["bestSellers"]) > 0
    print(f"PASS: /api/products/homepage-products returned {len(hp['products']['group1'])} in group1, {len(hp['bestSellers'])} best sellers")

    print("\n--- 4. Testing GET /api/products/shoppage-products ---")
    res = client.get("/api/products/shoppage-products")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    shop = res.get_json()
    assert len(shop) == 203
    print(f"PASS: /api/products/shoppage-products returned {len(shop)} cards")

    print("\n--- 5. Testing GET /api/products/<id>/similar ---")
    res = client.get(f"/api/products/{p_id}/similar")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    sim = res.get_json()
    assert sim["success"] is True
    assert len(sim["products"]) > 0
    print(f"PASS: /api/products/{p_id}/similar returned {len(sim['products'])} items")

    print("\n--- 6. Testing GET /api/admin/dashboard ---")
    res = client.get("/api/admin/dashboard", headers=headers)
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    dash = res.get_json()
    assert dash["success"] is True
    assert dash["metrics"]["totalProducts"] == 203
    print(f"PASS: /api/admin/dashboard metrics: {dash['metrics']}")

    print("\n--- 7. Testing GET /api/admin/products ---")
    res = client.get("/api/admin/products", headers=headers)
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    admin_prods = res.get_json()
    assert admin_prods["success"] is True
    assert admin_prods["total"] == 203
    print(f"PASS: /api/admin/products total: {admin_prods['total']}, page: {admin_prods['page']}")

    print("\n--- 8. Testing GET /api/admin/categories ---")
    res = client.get("/api/admin/categories", headers=headers)
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    cats = res.get_json()
    assert cats["success"] is True
    assert len(cats["categories"]) > 0
    print(f"PASS: /api/admin/categories returned {len(cats['categories'])} categories")

    print("\n--- 9. Testing GET /api/admin/inventory ---")
    res = client.get("/api/admin/inventory", headers=headers)
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    inv = res.get_json()
    assert inv["success"] is True
    assert inv["summary"]["totalProducts"] == 203
    print(f"PASS: /api/admin/inventory total valuation: ${inv['summary']['totalValuation']}")

    print("\n--- 10. Testing GET /api/admin/reviews ---")
    res = client.get("/api/admin/reviews", headers=headers)
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    revs = res.get_json()
    assert revs["success"] is True
    assert revs["total"] > 0
    print(f"PASS: /api/admin/reviews total: {revs['total']}")

    print("\n--- 11. Testing Product Admin CRUD (Create, Read, Update, Delete) ---")
    test_id = "comp-test-schema-001"
    create_payload = {
        "id": test_id,
        "name": "Test RTX Schema Super GPU",
        "category": "PC Components",
        "brand": "LUMEN • NVIDIA",
        "currentPrice": 999.00,
        "discount": 10,
        "stockQuantity": 15,
        "badgeText": "HOT",
        "cardSpecs": "24GB VRAM, PCIe 5.0, 4K Gaming",
        "shortDescription": "Test GPU for verifying two-tier schema architecture."
    }
    create_res = client.post("/api/admin/products", headers=headers, json=create_payload)
    assert create_res.status_code == 201, f"Expected 201, got {create_res.status_code}: {create_res.get_data(as_text=True)}"
    created_obj = create_res.get_json()["product"]
    assert "fixed" in created_obj and "variable" in created_obj, "Created product missing fixed/variable"
    assert created_obj["fixed"]["id"] == test_id
    assert created_obj["fixed"]["name"] == "Test RTX Schema Super GPU"
    assert created_obj["variable"]["price"]["regular"] == 999.00
    assert created_obj["variable"]["stock"]["quantity"] == 15
    print(f"PASS: Successfully created test product {test_id} with new schema!")

    # Update test product
    update_payload = {
        "name": "Test RTX Schema Super GPU (Updated)",
        "currentPrice": 899.00,
        "discount": 15,
        "stockQuantity": 20
    }
    update_res = client.put(f"/api/admin/products/{test_id}", headers=headers, json=update_payload)
    assert update_res.status_code == 200, f"Expected 200, got {update_res.status_code}"
    updated_obj = update_res.get_json()["product"]
    assert updated_obj["fixed"]["name"] == "Test RTX Schema Super GPU (Updated)"
    assert updated_obj["variable"]["price"]["regular"] == 899.00
    assert updated_obj["variable"]["stock"]["quantity"] == 20
    print(f"PASS: Successfully updated test product {test_id}!")

    # Delete test product
    del_res = client.delete(f"/api/admin/products/{test_id}", headers=headers)
    assert del_res.status_code == 200, f"Expected 200, got {del_res.status_code}"
    print(f"PASS: Successfully deleted test product {test_id}!")

    print("\n=======================================================")
    print("ALL PRODUCT API TESTS PASSED SUCCESSFULLY!")
    print("=======================================================")

if __name__ == "__main__":
    run_tests()
