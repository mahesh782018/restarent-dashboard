# payments.py

from flask import Blueprint, jsonify, request
from database import db
from models import Payment

payments_bp = Blueprint("payments", __name__)


# ==========================================
# GET All Payments
# ==========================================
@payments_bp.route("/payments", methods=["GET"])
def get_payments():
    try:
        payments = Payment.query.all()

        return jsonify([
            payment.to_dict()
            for payment in payments
        ]), 200

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# GET Payment By ID
# ==========================================
@payments_bp.route("/payments/<int:id>", methods=["GET"])
def get_payment(id):
    try:
        payment = Payment.query.get(id)

        if not payment:
            return jsonify({
                "message": "Payment not found"
            }), 404

        return jsonify(payment.to_dict()), 200

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# ADD New Payment
# ==========================================
@payments_bp.route("/payments", methods=["POST"])
def add_payment():
    try:
        data = request.get_json()

        payment = Payment(
            orderId=data["orderId"],
            date=data["date"],
            type=data["type"],
            due=data["due"],
            discount=data["discount"],
            tips=data["tips"],
            paid=data["paid"],
            status=data["status"]
        ) 

        db.session.add(payment)
        db.session.commit()

        return jsonify({
            "message": "Payment added successfully"
        }), 201

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# UPDATE Payment
# ==========================================
@payments_bp.route("/payments/<int:id>", methods=["PUT"])
def update_payment(id):
    try:
        payment = Payment.query.get(id)

        if not payment:
            return jsonify({
                "message": "Payment not found"
            }), 404

        data = request.get_json()

        payment.orderId = data.get("orderId", payment.orderId)
        payment.date = data.get("date", payment.date)
        payment.type = data.get("type", payment.type)
        payment.due = data.get("due", payment.due)
        payment.discount = data.get("discount", payment.discount)
        payment.tips = data.get("tips", payment.tips)
        payment.paid = data.get("paid", payment.paid)
        payment.status = data.get("status", payment.status)

        db.session.commit()

        return jsonify({
            "message": "Payment updated successfully"
        }), 200

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# DELETE Payment
# ==========================================
@payments_bp.route("/payments/<int:id>", methods=["DELETE"])
def delete_payment(id):
    try:
        payment = Payment.query.get(id)

        if not payment:
            return jsonify({
                "message": "Payment not found"
            }), 404

        db.session.delete(payment)
        db.session.commit()

        return jsonify({
            "message": "Payment deleted successfully"
        }), 200

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "error": str(e)
        }), 500