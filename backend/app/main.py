from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import Base, engine
from app.api.routes import (
    admin_dashboard,
    admin_orders,
    admin_products,
    admin_reviews,
    auth,
    cart,
    health,
    orders,
    pc_builder,
    products,
    site,
    support,
    users,
)

# Register all SQLAlchemy models in Base.metadata
import app.models  # noqa: F401


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Create missing database tables automatically on startup."""
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.PROJECT_VERSION,
    description="LUMEN Hardware E-Commerce REST API.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ROUTERS = [
    health.router,
    auth.router,
    users.router,
    products.router,
    admin_products.router,
    cart.router,
    orders.router,
    admin_orders.router,
    admin_dashboard.router,
    admin_reviews.router,
    support.router,
    site.router,
    pc_builder.router,
]

for router in ROUTERS:
    app.include_router(router, prefix=settings.API_V1_STR)


@app.get("/", tags=["Root"])
def root():
    """Return basic service metadata and links to docs and health check."""
    return {
        "service": settings.PROJECT_NAME,
        "version": settings.PROJECT_VERSION,
        "environment": settings.ENVIRONMENT,
        "docs": "/docs",
        "health": f"{settings.API_V1_STR}/health",
    }