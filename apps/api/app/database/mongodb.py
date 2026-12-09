from pymongo import MongoClient
from app.core.config import settings

_client = None

def get_client() -> MongoClient:
    global _client
    if _client is None:
        _client = MongoClient(settings.mongodb_url)
    return _client

def get_database():
    return get_client()[settings.mongodb_database]
