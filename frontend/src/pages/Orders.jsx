import React, { useEffect, useMemo, useState } from "react";

const sampleOrders = [
  { id: 10, date: "2025-10-01", item: "Item1", category: "Starters", size: "Small", qty: 1, price: 3.75, total: 3.75, status: "Completed", payment: "Paid" },
  { id: 11, date: "2025-10-01", item: "Item4", category: "Soft Drinks", size: "Regular", qty: 2, price: 3.75, total: 7.50, status: "Completed", payment: "Paid" },
  { id: 12, date: "2025-10-02", item: "Item6", category: "Mains", size: "Large", qty: 2, price: 5.50, total: 11.00, status: "Completed", payment: "Paid" },
];

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Replace with:
    // fetch("http://127.0.0.1:8000/orders").then(r=>r.json()).then(setOrders)
    setTimeout(() => { setOrders(sampleOrders); setLoading(false); }, 500);
  }, []);

  const filtered = useMemo(() => orders.filter(o =>
    o.item.toLowerCase().includes(search.toLowerCase()) ||
    String(o.id).includes(search)
  ), [orders, search]);

  return (
    <div style={{ padding: 24, fontFamily: "Segoe UI", background: "#f5f7fb", minHeight: "100vh" }}>
      <h1>Orders</h1>

      <input
        placeholder="Search by Order ID or Item..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: 10, width: 320, maxWidth: "100%", margin: "16px 0", borderRadius: 8, border: "1px solid #ccc" }}
      />

      {loading ? <p>Loading orders...</p> :
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff" }}>
            <thead style={{ background: "#2563eb", color: "#fff" }}>
              <tr>
                {["Order ID", "Date", "Item", "Category", "Size", "Qty", "Price", "Total", "Status", "Payment"].map(h =>
                  <th key={h} style={{ padding: 12, border: "1px solid #ddd" }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id}>
                  <td style={td}>{o.id}</td>
                  <td style={td}>{o.date}</td>
                  <td style={td}>{o.item}</td>
                  <td style={td}>{o.category}</td>
                  <td style={td}>{o.size}</td>
                  <td style={td}>{o.qty}</td>
                  <td style={td}>${o.price.toFixed(2)}</td>
                  <td style={td}>${o.total.toFixed(2)}</td>
                  <td style={td}><span style={{ background: "#dcfce7", padding: "4px 10px", borderRadius: 20 }}>{o.status}</span></td>
                  <td style={td}>{o.payment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>}
    </div>
  );
}
const td = { padding: 10, border: "1px solid #ddd" };
