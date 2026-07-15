# orders.py
from flask import Blueprint, jsonify, request
from database import db
from models import Order

orders_bp = Blueprint("orders", __name__)


# ==========================================
# GET ALL ORDERS
# ==========================================
@orders_bp.route("/orders", methods=["GET"])
def get_orders():
    try:
        orders = Order.query.all()

        return jsonify([
            order.to_dict()
            for order in orders
        ]), 200

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# GET ORDER BY ID
# ==========================================
@orders_bp.route("/orders/<int:id>", methods=["GET"])
def get_order(id):
    try:
        order = Order.query.get(id)

        if not order:
            return jsonify({
                "message": "Order not found"
            }), 404

        return jsonify(order.to_dict()), 200

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# ADD NEW ORDER
# ==========================================
@orders_bp.route("/orders", methods=["POST"])
def add_order():
    try:
        data = request.get_json()

        order = Order(
            date=data["date"],
            item=data["item"],
            category=data["category"],
            size=data["size"],
            qty=data["qty"],
            price=data["price"],
            total=data["total"],
            status=data["status"],
            payment=data["payment"]
        )

        db.session.add(order)
        db.session.commit()

        return jsonify({
            "message": "Order added successfully"
        }), 201

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# UPDATE ORDER
# ==========================================
@orders_bp.route("/orders/<int:id>", methods=["PUT"])
def update_order(id):
    try:
        order = Order.query.get(id)

        if not order:
            return jsonify({
                "message": "Order not found"
            }), 404

        data = request.get_json()

        order.date = data.get("date", order.date)
        order.item = data.get("item", order.item)
        order.category = data.get("category", order.category)
        order.size = data.get("size", order.size)
        order.qty = data.get("qty", order.qty)
        order.price = data.get("price", order.price)
        order.total = data.get("total", order.total)
        order.status = data.get("status", order.status)
        order.payment = data.get("payment", order.payment)

        db.session.commit()

        return jsonify({
            "message": "Order updated successfully"
        }), 200

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# DELETE ORDER
# ==========================================
@orders_bp.route("/orders/<int:id>", methods=["DELETE"])
def delete_order(id):
    try:
        order = Order.query.get(id)

        if not order:
            return jsonify({
                "message": "Order not found"
            }), 404

        db.session.delete(order)
        db.session.commit()

        return jsonify({
            "message": "Order deleted successfully"
        }), 200

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "error": str(e)
        }), 500