# models.py
from database import db


# ==========================
# User Model
# ==========================
class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "username": self.username
        }


# ==========================
# Menu Model
# ==========================
class Menu(db.Model):
    __tablename__ = "menu"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    category = db.Column(db.String(100))
    menu = db.Column(db.String(100))
    size = db.Column(db.String(100))
    price = db.Column(db.Float)
    status = db.Column(db.String(50))

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "category": self.category,
            "menu": self.menu,
            "size": self.size,
            "price": self.price,
            "status": self.status
        }


# ==========================
# Orders Model
# ==========================
class Order(db.Model):
    __tablename__ = "orders"

    id = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.String(50))
    item = db.Column(db.String(100))
    category = db.Column(db.String(100))
    size = db.Column(db.String(50))
    qty = db.Column(db.Integer)
    price = db.Column(db.Float)
    total = db.Column(db.Float)
    status = db.Column(db.String(50))
    payment = db.Column(db.String(50))

    def to_dict(self):
        return {
            "id": self.id,
            "date": self.date,
            "item": self.item,
            "category": self.category,
            "size": self.size,
            "qty": self.qty,
            "price": self.price,
            "total": self.total,
            "status": self.status,
            "payment": self.payment
        }


# ==========================
# Payment Model
# ==========================
class Payment(db.Model):
    __tablename__ = "payments"

    id = db.Column(db.Integer, primary_key=True)
    orderId = db.Column(db.Integer)
    date = db.Column(db.String(50))
    type = db.Column(db.String(50))
    due = db.Column(db.Float)
    discount = db.Column(db.Float)
    tips = db.Column(db.Float)
    paid = db.Column(db.Float)
    status = db.Column(db.String(50))

    def to_dict(self):
        return {
            "id": self.id,
            "orderId": self.orderId,
            "date": self.date,
            "type": self.type,
            "due": self.due,
            "discount": self.discount,
            "tips": self.tips,
            "paid": self.paid,
            "status": self.status
        }