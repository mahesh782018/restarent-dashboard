# config.py
import os


class Config:
    # Flask Secret Key
    SECRET_KEY = os.environ.get("SECRET_KEY") or "restaurant_dashboard_secret"

    # MySQL Database Configuration
    SQLALCHEMY_DATABASE_URI = (
        "mysql+pymysql://root:Welcome@localhost/restaurant"
    )

    # Disable modification tracking
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # SQLAlchemy Engine Options
    SQLALCHEMY_ENGINE_OPTIONS = {
        "pool_pre_ping": True,
        "pool_recycle": 300,
    }