# menu.py

from flask import Blueprint, jsonify, request
from database import db
from models import Menu

menu_bp = Blueprint("menu", __name__)


# ==========================================
# GET ALL MENU ITEMS
# ==========================================
@menu_bp.route("/menu", methods=["GET"])
def get_menu():
    try:
        items = Menu.query.all()

        return jsonify([
            item.to_dict()
            for item in items
        ]), 200

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# GET MENU ITEM BY ID
# ==========================================
@menu_bp.route("/menu/<int:id>", methods=["GET"])
def get_menu_item(id):
    try:
        item = Menu.query.get(id)

        if not item:
            return jsonify({
                "message": "Menu item not found"
            }), 404

        return jsonify(item.to_dict()), 200

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# ADD MENU ITEM
# ==========================================
@menu_bp.route("/menu", methods=["POST"])
def add_menu_item():
    try:
        data = request.get_json()

        item = Menu(
            name=data["name"],
            category=data["category"],
            menu=data["menu"],
            size=data["size"],
            price=data["price"],
            status=data["status"]
        )

        db.session.add(item)
        db.session.commit()

        return jsonify({
            "message": "Menu item added successfully"
        }), 201

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# UPDATE MENU ITEM
# ==========================================
@menu_bp.route("/menu/<int:id>", methods=["PUT"])
def update_menu_item(id):
    try:
        item = Menu.query.get(id)

        if not item:
            return jsonify({
                "message": "Menu item not found"
            }), 404

        data = request.get_json()

        item.name = data.get("name", item.name)
        item.category = data.get("category", item.category)
        item.menu = data.get("menu", item.menu)
        item.size = data.get("size", item.size)
        item.price = data.get("price", item.price)
        item.status = data.get("status", item.status)

        db.session.commit()

        return jsonify({
            "message": "Menu item updated successfully"
        }), 200

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "error": str(e)
        }), 500


# ==========================================
# DELETE MENU ITEM
# ==========================================
@menu_bp.route("/menu/<int:id>", methods=["DELETE"])
def delete_menu_item(id):
    try:
        item = Menu.query.get(id)

        if not item:
            return jsonify({
                "message": "Menu item not found"
            }), 404

        db.session.delete(item)
        db.session.commit()

        return jsonify({
            "message": "Menu item deleted successfully"
        }), 200

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "error": str(e)
        }), 500 