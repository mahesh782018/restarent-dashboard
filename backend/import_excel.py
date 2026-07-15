# import_excel.py
import pandas as pd

from app import app
from database import db
from models import Order, Payment, Menu


EXCEL_FILE = "restaurant_data.xlsx"


def import_orders(df):
    for _, row in df.iterrows():
        order = Order(
            date=row["date"],
            item=row["item"],
            category=row["category"],
            size=row["size"],
            qty=int(row["qty"]),
            price=float(row["price"]),
            total=float(row["total"]),
            status=row["status"],
            payment=row["payment"]
        )
        db.session.add(order)

    db.session.commit()
    print("✅ Orders imported successfully")


def import_payments(df):
    for _, row in df.iterrows():
        payment = Payment(
            orderId=int(row["orderId"]),
            date=row["date"],
            type=row["type"],
            due=float(row["due"]),
            discount=float(row["discount"]),
            tips=float(row["tips"]),
            paid=float(row["paid"]),
            status=row["status"]
        )
        db.session.add(payment)

    db.session.commit()
    print("✅ Payments imported successfully")


def import_menu(df):
    for _, row in df.iterrows():
        menu = Menu(
            name=row["name"],
            category=row["category"],
            menu=row["menu"],
            size=row["size"],
            price=float(row["price"]),
            status=row["status"]
        )
        db.session.add(menu)

    db.session.commit()
    print("✅ Menu imported successfully")


with app.app_context():

    excel = pd.ExcelFile(EXCEL_FILE)

    if "Orders" in excel.sheet_names:
        df = pd.read_excel(EXCEL_FILE, sheet_name="Orders")
        import_orders(df)

    if "Payments" in excel.sheet_names:
        df = pd.read_excel(EXCEL_FILE, sheet_name="Payments")
        import_payments(df)

    if "Menu" in excel.sheet_names:
        df = pd.read_excel(EXCEL_FILE, sheet_name="Menu")
        import_menu(df)

    print("🎉 Excel data imported successfully.")