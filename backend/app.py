from flask import Flask
from flask_cors import CORS

from config import Config
from database import init_db

from routes.auth import auth_bp
from routes.dashboard import dashboard_bp
from routes.orders import orders_bp
from routes.payments import payments_bp
from routes.menu import menu_bp
from routes.analytics import analytics_bp

app = Flask(__name__)

app.config.from_object(Config)

CORS(app)

# Initialize Database
init_db(app)

# Register Blueprints
app.register_blueprint(auth_bp, url_prefix="/api")
app.register_blueprint(dashboard_bp, url_prefix="/api")
app.register_blueprint(orders_bp, url_prefix="/api")
app.register_blueprint(payments_bp, url_prefix="/api")
app.register_blueprint(menu_bp, url_prefix="/api")
app.register_blueprint(analytics_bp, url_prefix="/api")


@app.route("/")
def home():
    return {
        "status": "success",
        "message": "Restaurant Dashboard API Running"
    }


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )