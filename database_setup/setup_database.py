"""
Master Database Setup & Seeding Runner for LUMEN Hardware.
Executes table creation followed by catalog, user, content, order, and coupon seeding.
"""

import sys
import os
import argparse
import subprocess

SETUP_DIR = os.path.dirname(os.path.abspath(__file__))
PYTHON_EXE = sys.executable

def run_step(step_num: int, script_name: str, desc: str, extra_args=None):
    script_path = os.path.join(SETUP_DIR, script_name)
    print("\n" + "=" * 70)
    print(f"  [STEP {step_num}] {desc}")
    print(f"  Executing: {script_name}")
    print("=" * 70)
    cmd = [PYTHON_EXE, script_path] + (extra_args or [])
    res = subprocess.run(cmd)
    if res.returncode != 0:
        print(f"\n[ERROR] Step {step_num} ({script_name}) failed with exit code {res.returncode}")
        sys.exit(res.returncode)
    print(f"[OK] Step {step_num} completed successfully.")

def main():
    parser = argparse.ArgumentParser(description="LUMEN Hardware — Complete Database Setup & Seeding")
    parser.add_argument("--drop", action="store_true", help="Drop existing tables before recreating (destructive)")
    args = parser.parse_args()

    print("*" * 70)
    print("  LUMEN Hardware — PostgreSQL Database Setup & Seeding")
    print("*" * 70)

    # Step 1: Create Schema Tables
    init_args = ["--drop"] if args.drop else []
    run_step(1, "init_db.py", "Initialize PostgreSQL Schema & Tables", init_args)

    # Step 2: Seed Product Catalog & Categories
    run_step(2, "import_products.py", "Seed Categories, Brands, Products & Variants")

    # Step 3: Seed Users, Addresses & Site Content
    run_step(3, "import_users_and_content.py", "Seed Users, Addresses, Support & Site Content")

    # Step 4: Seed Coupons & Purchase Orders
    run_step(4, "import_orders_coupons.py", "Seed Promotional Coupons & Historical Orders")

    print("\n" + "=" * 70)
    print("  ALL DATABASE SETUP & SEEDING COMPLETED SUCCESSFULLY!")
    print("=" * 70)
    print("Your PostgreSQL database (Local or Supabase) is fully initialized and populated.")

if __name__ == "__main__":
    main()
