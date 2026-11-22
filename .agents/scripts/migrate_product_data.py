import json
import re
from datetime import datetime
from pathlib import Path

PRODUCT_DATA_FILE = Path('backend/data/json/productData.json')

def clean_brand(brand_raw):
    if not brand_raw:
        return ["Lumen"]
    if isinstance(brand_raw, list):
        return [b.strip() for b in brand_raw if b.strip()]
    parts = [b.strip() for b in brand_raw.split("•") if b.strip()]
    if not parts:
        return [brand_raw.strip()]
    # Normalize title case for each brand component
    return [p.title() if p.isupper() and len(p) > 4 else p for p in parts]

def parse_duration(text):
    if not text:
        return ""
    m = re.search(r'(\d+\s*(?:Year|Years|Day|Days|Month|Months))', text, re.IGNORECASE)
    if m:
        return m.group(1).title()
    return text.strip()

def parse_date(date_raw):
    if not date_raw:
        return "2026-09-15"
    s = str(date_raw).strip()
    # Check if already YYYY-MM-DD
    if re.match(r'^\d{4}-\d{2}-\d{2}$', s):
        return s
    for fmt in ('%b %d, %Y', '%B %d, %Y', '%Y-%m-%d', '%d %b %Y'):
        try:
            return datetime.strptime(s, fmt).strftime('%Y-%m-%d')
        except ValueError:
            pass
    return "2026-09-15"

def migrate_product(p):
    # Check if already migrated
    if "fixed" in p and "variable" in p:
        return p

    prod_id = str(p.get("id") or "")
    sku = p.get("sku") or f"SKU-{prod_id.upper()}"
    slug = p.get("slug") or p.get("name", "").lower().replace(" ", "-")
    name = p.get("name") or "Unnamed Product"
    category = p.get("category") or "PC Components"
    sub_category = p.get("subCategory") or ""

    media_raw = p.get("media") or {}
    main_image = media_raw.get("mainImage") or p.get("mainImage") or ""
    thumbnails = media_raw.get("thumbnails") or p.get("thumbnails") or []
    if not thumbnails and main_image:
        thumbnails = [main_image]

    specs_raw = p.get("specifications") or {}
    card_specs = specs_raw.get("cardSpecs") or p.get("cardSpecs") or []

    quick_overview = []
    for qo in specs_raw.get("quickOverview") or p.get("quickOverview") or []:
        quick_overview.append({
            "label": qo.get("label", ""),
            "value": qo.get("value", "")
        })

    specs = []
    for sp in specs_raw.get("specs") or p.get("specs") or []:
        specs.append({
            "category": sp.get("category", ""),
            "rows": [
                {
                    "name": r.get("name", ""),
                    "value": r.get("value", "")
                }
                for r in sp.get("rows", [])
            ]
        })

    desc_raw = p.get("description") or {}
    if isinstance(desc_raw, str):
        description = {
            "heading": name,
            "paragraphs": [desc_raw],
            "boxContents": [name]
        }
    else:
        description = {
            "heading": desc_raw.get("heading") or f"Overview for {name}",
            "paragraphs": desc_raw.get("paragraphs") or ([desc_raw.get("short")] if desc_raw.get("short") else ["High-performance hardware component engineered for reliability and speed."]),
            "boxContents": desc_raw.get("boxContents") or [name]
        }

    # Assurance (Warranty & Guarantee)
    assurance = []
    w = p.get("warranty")
    if w:
        assurance.append({"type": "warranty", "time": parse_duration(w)})
    g = p.get("guarantee") or p.get("gurrenty")
    if g:
        assurance.append({"type": "guarantee", "time": parse_duration(g)})
    if not assurance:
        assurance = [
            {"type": "warranty", "time": "1 Year"},
            {"type": "guarantee", "time": "14 Days"}
        ]

    # Variants (split into fixed.variants and variable.variants)
    raw_variants = p.get("variants") or []
    if isinstance(raw_variants, dict):
        raw_variants = raw_variants.get("variant", [])

    stock_raw = p.get("stock") or {}
    qty = int(stock_raw.get("quantity", 25) if isinstance(stock_raw, dict) else (stock_raw if isinstance(stock_raw, int) else 25))

    fixed_variants = []
    variable_variants = []
    for idx, v in enumerate(raw_variants):
        v_type = v.get("type") or v.get("label") or f"Option-{idx+1}"
        v_id = f"var-{v_type.lower().replace(' ', '-')}"

        options = []
        stocks = []
        price_modifiers = []

        for opt in v.get("options", []):
            options.append({
                "name": opt.get("name", ""),
                "isDefault": bool(opt.get("isDefault", False))
            })
            # Stock number
            s = opt.get("stock")
            if isinstance(s, (int, float)):
                stocks.append(int(s))
            elif isinstance(s, str) and "in stock" in s.lower():
                stocks.append(qty)
            else:
                stocks.append(qty)
            # Price modifier
            price_modifiers.append(int(opt.get("priceModifier", 0)))

        fixed_variants.append({
            "id": v_id,
            "label": v.get("label") or v_type,
            "options": options
        })
        variable_variants.append({
            "id": v_id,
            "stock": stocks,
            "priceModifier": price_modifiers
        })

    # Fixed section
    fixed = {
        "id": prod_id,
        "sku": sku,
        "slug": slug,
        "name": name,
        "brand": clean_brand(p.get("brand")),
        "category": category,
        "subCategory": sub_category,
        "media": {
            "mainImage": main_image,
            "thumbnails": thumbnails
        },
        "specifications": {
            "cardSpecs": card_specs,
            "quickOverview": quick_overview,
            "specs": specs
        },
        "description": description,
        "assurance": assurance,
        "variants": fixed_variants
    }

    # Variable section
    badge_raw = p.get("badge")
    if badge_raw and isinstance(badge_raw, dict) and badge_raw.get("text"):
        badge = {
            "text": badge_raw.get("text", ""),
            "type": badge_raw.get("type", "accent")
        }
    else:
        badge = {
            "text": "",
            "type": ""
        }

    pricing_raw = p.get("pricing") or p.get("price") or {}
    current_p = pricing_raw.get("current", 0)
    old_p = pricing_raw.get("old")
    discount_p = pricing_raw.get("discount", 0)

    # In new schema: price: { regular, discount }
    # regular price is the regular retail price (old_p if present and > current_p, else current_p)
    if old_p and float(old_p) > float(current_p):
        regular_val = float(old_p)
        if discount_p:
            discount_val = int(discount_p) if isinstance(discount_p, (int, float)) else int(re.sub(r'[^\d]', '', str(discount_p)) or 0)
        else:
            discount_val = round(((regular_val - float(current_p)) / regular_val) * 100)
    else:
        regular_val = float(current_p)
        discount_val = int(discount_p) if isinstance(discount_p, (int, float)) else 0

    monthly_sales = stock_raw.get("monthlySales") if isinstance(stock_raw, dict) else {}
    total_sold = int(monthly_sales.get("sold", 0) if isinstance(monthly_sales, dict) else 0)

    # Promo
    promo_raw = p.get("promo") or {}
    promo = {
        "code": promo_raw.get("code", ""),
        "text": promo_raw.get("text", "")
    }

    # Reviews -> review (singular)
    rev_raw = p.get("reviews") or p.get("review") or {}
    rev_dist = rev_raw.get("distribution") or rev_raw.get("bars") or []
    distribution = []
    if rev_dist and isinstance(rev_dist[0], dict):
        for d in rev_dist:
            distribution.append({
                "stars": int(d.get("stars", 5)),
                "count": int(d.get("count", 0))
            })
    elif rev_dist and isinstance(rev_dist[0], (int, float)):
        for s_idx, cnt in enumerate(rev_dist):
            distribution.append({
                "stars": 5 - s_idx,
                "count": int(cnt)
            })
    else:
        distribution = [{"stars": s, "count": 0} for s in range(5, 0, -1)]

    rev_list = []
    for r in rev_raw.get("list", []):
        rev_list.append({
            "id": r.get("id", f"rev-{prod_id}-{len(rev_list)+1}"),
            "reviewerName": r.get("reviewerName", "Verified Customer"),
            "reviewerId": r.get("reviewerId", "usr_customer"),
            "date": parse_date(r.get("date")),
            "stars": int(r.get("stars", 5)),
            "title": r.get("title", ""),
            "description": r.get("description", "")
        })

    review = {
        "score": float(rev_raw.get("score", 5.0)),
        "count": int(rev_raw.get("count", len(rev_list))),
        "distribution": distribution,
        "list": rev_list
    }

    # FAQ
    raw_faq = p.get("faq") or []
    faq = [
        {
            "question": f.get("question") or f.get("q", ""),
            "answer": f.get("answer") or f.get("a", "")
        }
        for f in raw_faq
    ]

    variable = {
        "badge": badge,
        "price": {
            "regular": regular_val,
            "discount": discount_val
        },
        "stock": {
            "quantity": qty,
            "totalSold": total_sold
        },
        "variants": variable_variants,
        "promo": promo,
        "review": review,
        "faq": faq
    }

    return {
        "fixed": fixed,
        "variable": variable
    }

def main():
    with open(PRODUCT_DATA_FILE, 'r', encoding='utf-8') as f:
        data = json.load(f)

    print(f"Loaded {len(data)} products from {PRODUCT_DATA_FILE}")

    migrated = [migrate_product(p) for p in data]

    # Verify first product matches schema
    first = migrated[0]
    assert "fixed" in first and "variable" in first
    assert "id" in first["fixed"]
    assert "sku" in first["fixed"]
    assert "brand" in first["fixed"] and isinstance(first["fixed"]["brand"], list)
    assert "assurance" in first["fixed"] and isinstance(first["fixed"]["assurance"], list)
    assert "price" in first["variable"] and "regular" in first["variable"]["price"]
    assert "review" in first["variable"] and "list" in first["variable"]["review"]

    # Write backup
    backup_file = PRODUCT_DATA_FILE.with_suffix('.json.bak')
    with open(backup_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=4, ensure_ascii=False)
    print(f"Created backup at {backup_file}")

    # Write migrated data
    with open(PRODUCT_DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(migrated, f, indent=4, ensure_ascii=False)

    print(f"Successfully migrated {len(migrated)} products to new 'fixed'/'variable' schema in {PRODUCT_DATA_FILE}")

if __name__ == "__main__":
    main()
