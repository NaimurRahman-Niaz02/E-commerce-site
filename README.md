# LUMEN Hardware — E-Commerce Platform

A full-stack e-commerce platform for computer hardware, built with React, FastAPI, PostgreSQL, and Firebase Authentication.

**Live Demo:** [https://e-commerce-site-naim02.vercel.app](https://e-commerce-site-naim02.vercel.app/)

## Project Overview

LUMEN Hardware provides a storefront for discovering, searching, comparing, wishlisting, and purchasing computer components. Customers can manage their accounts and orders, complete checkout, and use the PC Builder to create compatible builds. A role-protected administration portal supports product, category, inventory, order, coupon, review, support, and storefront-content management.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | JavaScript, React 19, React Router 7 |
| UI and icons | Font Awesome 7, custom CSS components |
| Frontend authentication | Firebase JavaScript SDK 12  |
| Backend | Python 3.10+, FastAPI, Uvicorn |
| Validation and configuration | Pydantic 2, Pydantic Settings, `python-dotenv` |
| ORM and database driver | SQLAlchemy 2, `psycopg2-binary` |
| Database | PostgreSQL with JSONB support |
| Backend authentication | Firebase Admin SDK 7 |


The exact Python package versions are pinned in [`backend/requirements.txt`](backend/requirements.txt). Frontend dependency versions and the npm lockfile are maintained in [`frontend/package.json`](frontend/package.json) and [`frontend/package-lock.json`](frontend/package-lock.json).

## Architecture

```mermaid
flowchart LR
    subgraph Browser[Browser]
        React[React SPA<br/>Storefront · Customer Account · Cart · Checkout · PC Builder · Admin Portal]
        FirebaseSDK[Firebase JavaScript SDK]
        APIClient[REST API Client]
        React --> FirebaseSDK
        React --> APIClient
    end

    subgraph Firebase[Firebase]
        Auth[Firebase Authentication]
        Storage[Firebase Storage]
    end

    subgraph Backend[FastAPI Backend]
        API[FastAPI Application]
        AdminSDK[Firebase Admin SDK]
        Services[API Routes and Business Services]
        ORM[SQLAlchemy ORM]
        API --> AdminSDK
        API --> Services
        Services --> ORM
    end

    Database[(PostgreSQL)]

    FirebaseSDK -->|Sign-in and ID token| Auth
    React -->|Profile image uploads| Storage
    APIClient -->|HTTP / JSON + Firebase ID token| API
    AdminSDK -->|Verify ID token| Auth
    ORM --> Database
```

## Project Setup

#### Prerequisites

- Git
- Node.js 18+ and npm
- Python 3.10+
- PostgreSQL 14+
- Firebase project with Authentication enabled
- Firebase Storage configured for profile-image uploads

#### 1. Clone the repository

```bash
git clone https://github.com/NaimurRahman-Niaz02/E-commerce-site.git  # Clone the repository
cd E-commerce-site                                                    # Enter the project directory
```

#### 2. Prepare the PostgreSQL database

```bash
psql -U postgres -c "CREATE USER lumen_user WITH PASSWORD 'your_password';"  # Create the application database user
psql -U postgres -c "CREATE DATABASE lumen_db OWNER lumen_user;"              # Create the application database
```

#### 3. Prepare and run the backend

```bash
cd backend                                      # Enter the backend directory
cp .env.example .env                            # Create backend/.env (PowerShell: Copy-Item .env.example .env)

python -m venv .venv                             # Create a Python virtual environment
source .venv/bin/activate                        # Activate the environment (PowerShell: .venv\Scripts\Activate.ps1)

python -m pip install --upgrade pip              # Upgrade pip
pip install -r requirements.txt                 # Install backend dependencies

cd ..                                            # Return to the repository root
python database_setup/init_db.py                # Initialize database tables

cd backend                                       # Return to the backend directory
uvicorn app.main:app --host 0.0.0.0 --port 5000 --reload  # Start the FastAPI development server
```

Configure the required environment variables in `backend/.env` using the table below before starting the backend.

#### 4. Prepare and run the frontend

Run these commands in a second terminal from the repository root.

```bash
cd frontend                                     # Enter the frontend directory
cp .env.example .env                            # Create frontend/.env (PowerShell: Copy-Item .env.example .env)

npm ci                                          # Install frontend dependencies from the lockfile
npm start                                       # Start the React development server
```

Configure the required environment variables in `frontend/.env` using the table below before starting the frontend.

The frontend runs at `http://localhost:3000` and the backend at `http://localhost:5000`.

### Environment Variables

#### Backend — `backend/.env`

| Variable | Description |
|---|---|
| `ENVIRONMENT` | Runtime environment; use `development` locally. |
| `DEBUG` | Debug mode; defaults to `True`. |
| `HOST` | Backend host; defaults to `0.0.0.0`. |
| `PORT` | Backend port; defaults to `5000`. |
| `CORS_ORIGINS` | JSON array of allowed frontend origins, e.g. `["http://localhost:3000","http://127.0.0.1:3000"]`. |
| `DATABASE_URL` | Required PostgreSQL URL, e.g. `postgresql+psycopg2://lumen_user:your_password@localhost:5432/lumen_db`. |
| `FIREBASE_PROJECT_ID` | Required Firebase project ID. |
| `FIREBASE_CREDENTIALS_PATH` | Optional path to Firebase service-account JSON; uses application-default credentials when unset or unavailable. |

#### Frontend — `frontend/.env`

| Variable | Description |
|---|---|
| `REACT_APP_API_BASE_URL` | Backend API base URL, including `/api`; e.g. `http://localhost:5000/api`. |
| `REACT_APP_BACKEND_ROOT` | Optional backend root URL for serving relative backend assets; derived from the API URL by default. |
| `REACT_APP_FIREBASE_API_KEY` | Firebase Web App API key. |
| `REACT_APP_FIREBASE_AUTH_DOMAIN` | Firebase Authentication domain. |
| `REACT_APP_FIREBASE_PROJECT_ID` | Firebase project ID; must match the backend project. |
| `REACT_APP_FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket used for file uploads. |
| `REACT_APP_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID. |
| `REACT_APP_FIREBASE_APP_ID` | Firebase Web App ID. |

### Demo Data Import

#### Manual import (Optional)

```bash
python database_setup/import_products.py           # Import the product catalogue, variants, reviews, and FAQs
python database_setup/import_users_and_content.py   # Import users, account data, and site content
python database_setup/import_orders_coupons.py      # Import coupons and historical orders
```

#### One-step import (recommended after the importer issues are fixed)

```bash
python database_setup/setup_database.py --drop     # Recreate the schema and run all demo-data imports
```

> **Warning:** The `--drop` flag deletes existing application tables and their data before recreating them. Omit `--drop` to preserve existing tables and data.
>
> **Current status:** The users/content and orders/coupons import scripts contain known import/path errors. As a result, the complete manual and one-step demo-data imports will not finish until these issues are fixed.

### Scripts

| Area | Command | Run from | Description |
|---|---|---|---|
| Frontend | `npm start` | `frontend/` | Start the React development server. |
| Frontend | `npm run build` | `frontend/` | Create an optimized production build in `build/`. |
| Frontend | `npm test` | `frontend/` | Run the configured test runner in watch mode. |
| Frontend | `npm test -- --watchAll=false` | `frontend/` | Run tests once without watch mode. |
| Frontend | `npm run eject` | `frontend/` | Eject Create React App configuration; this is a one-way operation. |
| Backend | `uvicorn app.main:app --host 0.0.0.0 --port 5000 --reload` | `backend/` | Start the FastAPI development server. |
| Database | `python database_setup/init_db.py` | Repository root | Create and verify the database tables. |
| Database | `python database_setup/init_db.py --drop` | Repository root | Drop existing application tables, then recreate them. |
| Database | `python database_setup/import_products.py` | Repository root | Import products, variants, reviews, and FAQs. |
| Database | `python database_setup/import_users_and_content.py` | Repository root | Import users, account data, and site content; currently blocked by import/path errors. |
| Database | `python database_setup/import_orders_coupons.py` | Repository root | Import coupons and historical orders; currently blocked by an undefined `SETUP_DIR`. |
| Database | `python database_setup/setup_database.py` | Repository root | Initialize the schema and run all import scripts; currently blocked by importer errors. |
| Database | `python database_setup/setup_database.py --drop` | Repository root | Drop/recreate the schema and run all imports; destructive and currently blocked by importer errors. |

## Project Structure

**Repository layout:** This is a monorepo. The frontend, backend, and database setup utilities are maintained in separate directories. Run commands from the directory indicated in each section.

```text
.
├── README.md                         # Main project documentation
├── LICENSE                           # MIT License
├── .gitignore                        # Excludes secrets, environments, caches, and builds
│
├── frontend/                         # React customer storefront and admin SPA
│   ├── .env.example                  # Frontend environment-variable template
│   ├── package.json                  # Frontend dependencies and npm scripts
│   ├── package-lock.json             # Locked frontend dependency tree
│   ├── public/                       # HTML entry point, icon, and banner images
│   └── src/
│       ├── App.js                    # Application routes and page/layout composition
│       ├── index.js                  # React application entry point
│       ├── Firebase/                 # Firebase Web SDK initialization
│       ├── api/                      # API client and customer/store API modules
│       │   └── admin/                # Admin-specific API modules
│       ├── authentication/           # Auth provider, login, signup, and route guards
│       ├── assets/                   # Shared icons and global stylesheets
│       ├── components/
│       │   ├── AdminEnd/             # Admin dashboard and management screens
│       │   │   ├── Categories/
│       │   │   ├── ContentManagement/
│       │   │   ├── Coupons/
│       │   │   ├── Customers/
│       │   │   ├── Dashboard/
│       │   │   ├── Inventory/
│       │   │   ├── Layout/
│       │   │   ├── Orders/
│       │   │   ├── Products/
│       │   │   ├── Reviews/
│       │   │   ├── Settings/
│       │   │   ├── Support/
│       │   │   └── shared/           # Reusable admin UI components
│       │   ├── Common/               # Shared navigation and common components
│       │   └── UserEnd/              # Customer-facing storefront and account pages
│       │       ├── About/
│       │       ├── Account/          # Profile, orders, addresses, reviews, support, etc.
│       │       ├── BuildPC/          # PC builder UI and build stages
│       │       ├── Cart/
│       │       ├── Checkout/         # Delivery, review, payment, confirmation
│       │       ├── Compare/
│       │       ├── Footer/
│       │       ├── HomePage/
│       │       ├── Navbar/
│       │       ├── NavbarMegaMenu/
│       │       ├── ProductCard/
│       │       ├── ProductDetails/
│       │       ├── Shop/             # Catalogue, filters, search, and toolbar
│       │       └── Wishlist/
│       ├── context/                  # Checkout and product-comparison state
│       ├── data/                     # Static frontend data (e.g. Bangladesh districts)
│       └── utils/                    # Currency, slug, and other helper functions
│
├── backend/                          # FastAPI application and database layer
│   ├── .env.example                  # Backend environment-variable template
│   ├── requirements.txt              # Pinned Python dependencies
│   └── app/
│       ├── main.py                   # FastAPI app, middleware, router registration, startup
│       ├── api/
│       │   └── routes/               # Health, auth, storefront, customer, and admin endpoints
│       ├── core/                     # Settings, database engine, Firebase, and security
│       ├── models/                   # SQLAlchemy models for PostgreSQL tables
│       ├── schemas/                  # Pydantic request/response schemas
│       └── services/                 # Product, pricing, and PC-builder business logic
│
└── database_setup/                   # PostgreSQL schema and JSON import utilities
    ├── data/
    │   ├── coupons.json              # Demo coupon definitions
    │   ├── productData.json          # Hardware catalogue data
    │   ├── settings.json             # Store and commerce settings
    │   ├── siteData.json             # Homepage, authentication, and About content
    │   └── userData.json             # Demo users and related account/order data
    ├── init_db.py                   # Create and verify SQLAlchemy tables
    ├── import_products.py            # Import catalogue, variants, reviews, and FAQs
    ├── import_users_and_content.py   # Import users, account data, and site content
    ├── import_orders_coupons.py      # Import coupons and historical orders
    └── setup_database.py             # Master database setup and seed runner
```

## Known Limitations

- **Full demo-data import is currently blocked:** the users/content importer has an incorrect module path and seed-data directory; the coupon/order importer references an undefined `SETUP_DIR`.
- **Payments are demo-only:** no payment gateway is integrated, so checkout does not authorize or capture real payments.
- **No migration framework:** the application creates missing tables with SQLAlchemy `create_all()` but does not manage schema upgrades.
- **No automated test suite:** test dependencies and a test command are configured, but project test files are not included.
- **Firebase Storage setup required:** profile-image uploads depend on a configured Storage bucket and security rules.
- **Admin provisioning is partly hard-coded:** administrator email addresses and user IDs are defined in application/seed code.
- **Development authentication fallback:** unverified token payloads and test tokens can be accepted when `ENVIRONMENT=development`.

## License

This project is for educational purposes. It is open-source and available under the **MIT License**. Feel free to fork, modify, and use it for your own learning or portfolio projects.

**Developed by [NaimurRahman-Niaz02](https://github.com/NaimurRahman-Niaz02)**
