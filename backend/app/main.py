import importlib

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

# Create FastAPI application
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
)

# -----------------------------
# CORS Configuration
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Register all API routers
# -----------------------------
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

# -----------------------------
# Root Endpoint
# -----------------------------
@app.get("/")
def root():
    return {
        "project": settings.APP_NAME,
        "status": "Running",
        "version": settings.APP_VERSION,
    }

# -----------------------------
# Health Check
# -----------------------------
@app.get("/health")
def health():
    return {
        "status": "healthy",
    }