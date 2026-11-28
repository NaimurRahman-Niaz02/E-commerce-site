# LUMEN Hardware — Database Setup & Seeding

This directory contains database initialization scripts and sanitized seed data for the LUMEN Hardware E-Commerce platform. It enables initializing and populating any local PostgreSQL cluster or managed cloud database (e.g. Supabase, Railway, Neon, AWS RDS).

---

## Directory Structure

```text
database_setup/
├── setup_database.py           # Master runner: creates tables & seeds all data
├── init_db.py                  # Creates all 21 SQLAlchemy PostgreSQL tables
├── import_products.py          # Seeds categories, subcategories, brands, products, variants
├── import_users_and_content.py # Seeds demo users, addresses, support tickets, site content
├── import_orders_coupons.py    # Seeds promotional coupons, orders, and payment records
└── data/
    ├── productData.json        # 203 hardware products with full specs & Unsplash images
    ├── userData.json           # Sanitized user profiles, addresses, carts, and order snapshots
    ├── coupons.json            # Active promotional store discount coupons
    ├── settings.json           # Global store currency, tax, and inventory settings
    └── siteData.json           # Hero carousel slides, auth banners, and about section
```

---

## How to Set Up the Database

### Prerequisites
1. Ensure your backend virtual environment dependencies are installed:
   ```bash
   pip install -r backend/requirements.txt
   ```
2. Configure `DATABASE_URL` in `backend/.env` (pointing to your local PostgreSQL or Supabase instance):
   ```bash
   # Local example:
   DATABASE_URL=postgresql+psycopg2://postgres:your_password@localhost:5432/lumen_db

   # Supabase pooler example:
   DATABASE_URL=postgresql+psycopg2://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?sslmode=require
   ```

---

### One-Command Setup (Recommended)

Run the master setup script:
```bash
python database_setup/setup_database.py
```

To recreate tables from scratch (drops existing tables first):
```bash
python database_setup/setup_database.py --drop
```

---

### Individual Step Execution (Optional)

You can also run individual steps manually if needed:

1. **Initialize Tables Only:**
   ```bash
   python database_setup/init_db.py
   ```
2. **Seed Products Only:**
   ```bash
   python database_setup/import_products.py
   ```
3. **Seed Users & Content Only:**
   ```bash
   python database_setup/import_users_and_content.py
   ```
4. **Seed Orders & Coupons Only:**
   ```bash
   python database_setup/import_orders_coupons.py
   ```
