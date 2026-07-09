import os
from dotenv import load_dotenv

load_dotenv()

BACKEND_URL = os.getenv("BACKEND_URL")

API_TOKEN = os.getenv("API_TOKEN")

COLLECTION_INTERVAL = int(
    os.getenv("COLLECTION_INTERVAL", 30)
)