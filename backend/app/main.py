import importlib

from fastapi import FastAPI

from app.core.config import settings

# Create FastAPI application
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
)

# Register all API routers
ROUTERS = [
    "app.api.auth",
    "app.api.users",
    "app.api.organizations",
    "app.api.clusters",
    "app.api.metrics",
]
for module_name in ROUTERS:
    try:
        module = importlib.import_module(module_name)
        app.include_router(module.router)
        print(f"Loaded router: {module_name}")
    except ImportError as e:
        print(f"Failed to load {module_name}: {e}")


@app.get("/")
def root():
    return {
        "project": settings.APP_NAME,
        "status": "Running",
        "version": settings.APP_VERSION,
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
    }