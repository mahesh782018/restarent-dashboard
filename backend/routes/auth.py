# auth.py
from flask import Blueprint, request, jsonify
from models import User

auth_bp = Blueprint("auth", __name__)


# ==========================================
# LOGIN API
# ==========================================
@auth_bp.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        username = data.get("username")
        password = data.get("password")

        if not username or not password:
            return jsonify({
                "message": "Username and Password are required"
            }), 400

        user = User.query.filter_by(username=username).first()

        if not user:
            return jsonify({
                "message": "User not found"
            }), 404

        # For demo purpose only
        # Replace with password hashing in production
        if user.password != password:
            return jsonify({
                "message": "Invalid Password"
            }), 401

        return jsonify({
            "message": "Login Successful",
            "access_token": "restaurant_dashboard_token",
            "username": user.username
        }), 200

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# REGISTER API
# ==========================================
@auth_bp.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()

        username = data.get("username")
        password = data.get("password")

        if not username or not password:
            return jsonify({
                "message": "Username and Password are required"
            }), 400

        existing_user = User.query.filter_by(
            username=username
        ).first()

        if existing_user:
            return jsonify({
                "message": "Username already exists"
            }), 409

        new_user = User(
            username=username,
            password=password
        )

        from database import db

        db.session.add(new_user)
        db.session.commit()

        return jsonify({
            "message": "User Registered Successfully"
        }), 201

    except Exception as e:
        from database import db
        db.session.rollback()

        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# GET ALL USERS (Optional)
# ==========================================
@auth_bp.route("/users", methods=["GET"])
def get_users():
    try:
        users = User.query.all()

        return jsonify([
            user.to_dict()
            for user in users
        ]), 200

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500 