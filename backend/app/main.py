import importlib

from fastapi import FastAPI

from app.core.config import settings

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
)

# Register API routers
try:
    auth_module = importlib.import_module("app.api.auth")
    app.include_router(auth_module.router)
except ImportError as e:
    print(f"Auth router not loaded: {e}")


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