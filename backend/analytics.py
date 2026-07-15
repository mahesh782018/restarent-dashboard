# analytics.py

from flask import Blueprint, jsonify
from sqlalchemy import func

from database import db
from models import Order, Payment, Menu

analytics_bp = Blueprint("analytics", __name__)


@analytics_bp.route("/analytics", methods=["GET"])
def get_analytics():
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

        # Completed Orders
        completed_orders = Order.query.filter_by(
            status="Completed"
        ).count()

        completion_percentage = (
            round((completed_orders / total_orders) * 100, 2)
            if total_orders > 0 else 0
        )

        # Payment Distribution
        card_payments = Payment.query.filter_by(type="Card").count()
        cash_payments = Payment.query.filter_by(type="Cash").count()

        payment_total = card_payments + cash_payments

        card_percentage = (
            round((card_payments / payment_total) * 100, 2)
            if payment_total > 0 else 0
        )

        cash_percentage = (
            round((cash_payments / payment_total) * 100, 2)
            if payment_total > 0 else 0
        )

        # Menu Distribution
        food_items = Menu.query.filter_by(menu="Food").count()
        drink_items = Menu.query.filter_by(menu="Drinks").count()

        total_categories = food_items + drink_items

        food_percentage = (
            round((food_items / total_categories) * 100, 2)
            if total_categories > 0 else 0
        )

        drink_percentage = (
            round((drink_items / total_categories) * 100, 2)
            if total_categories > 0 else 0
        )

        return jsonify({
            "orders": total_orders,
            "revenue": float(total_revenue),
            "payments": total_payments,
            "items": total_menu_items,
            "completed": completion_percentage,
            "card": card_percentage,
            "cash": cash_percentage,
            "food": food_percentage,
            "drinks": drink_percentage
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500