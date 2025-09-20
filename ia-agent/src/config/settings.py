import os

API_BASE_URL = os.getenv("API_BASE_URL", "http://localhost:3000/api")
UPDATE_INTERVAL_SECONDS = int(os.getenv("UPDATE_INTERVAL_SECONDS", 3600))  # 1 hora


