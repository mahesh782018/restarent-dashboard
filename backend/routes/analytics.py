from flask import Blueprint, jsonify

analytics_bp = Blueprint("analytics", __name__)

@analytics_bp.route("/analytics", methods=["GET"])
def get_analytics():
    return jsonify({
        "orders": 120,
        "revenue": 12450,
        "payments": 98,
        "items": 45,
        "card": 60,
        "cash": 40,
        "completed": 95,
        "food": 70,
        "drinks": 30
    })