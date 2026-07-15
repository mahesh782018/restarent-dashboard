# dashboard.py
from flask import Blueprint, jsonify
from sqlalchemy import func

from database import db
from models import Order, Payment, Menu

dashboard_bp = Blueprint("dashboard", __name__)


# ==========================================
# Dashboard API
# ==========================================
@dashboard_bp.route("/dashboard", methods=["GET"])
def get_dashboard():
    try:

        # Total Orders
        total_orders = Order.query.count()

        # Total Revenue
        total_revenue = db.session.query(
            func.sum(Payment.paid)
        ).scalar() or 0

        # Total Payments
        total_payments = Payment.query.count()

        # Total Menu Items
        total_menu_items = Menu.query.count()

        # Recent Orders
        recent_orders = (
            Order.query
            .order_by(Order.id.desc())
            .limit(5)
            .all()
        )

        return jsonify({
            "totalOrders": total_orders,
            "revenue": float(total_revenue),
            "payments": total_payments,
            "menuItems": total_menu_items,
            "recentOrders": [
                order.to_dict()
                for order in recent_orders
            ]
        }), 200

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500