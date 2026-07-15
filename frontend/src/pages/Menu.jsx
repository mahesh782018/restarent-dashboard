import React, { useEffect, useMemo, useState } from "react";
const sample = [{ id: 1, name: "Item1", category: "Starters", menu: "Food", size: "Small, Large", price: "1.50,2.50", status: "Available" }, { id: 2, name: "Item2", category: "Starters", menu: "Food", size: "Regular", price: "3.00", status: "Available" }, { id: 8, name: "Item8", category: "Desserts", menu: "Drinks", size: "Small, Large", price: "3.75,6.50", status: "Available" }];
const td = { padding: 10, border: "1px solid #ddd" };
export default function Menu() {
    const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [search, setSearch] = useState("");
    useEffect(() => { setTimeout(() => { setItems(sample); setLoading(false) }, 500) }, []);
    const filtered = useMemo(() => items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase())), [items, search]);
    return <div style={{ padding: 24, fontFamily: "Segoe UI", background: "#f4f6f9", minHeight: "100vh" }}>
        <h1>Restaurant Menu</h1>
        <div style={{ display: "flex", gap: 16, margin: "16px 0", flexWrap: "wrap" }}>
            <div style={{ background: "#fff", padding: 16, borderRadius: 10 }}>Total Items: <b>{filtered.length}</b></div>
        </div>
        <input placeholder="Search Item or Category" value={search} onChange={e => setSearch(e.target.value)} style={{ padding: 10, width: 320, maxWidth: "100%", marginBottom: 16, border: "1px solid #ccc", borderRadius: 8 }} />
        {loading ? <p>Loading menu...</p> : <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", background: "#fff" }}>
            <thead style={{ background: "#2563eb", color: "#fff" }}><tr>{["ID", "Item", "Category", "Menu", "Size", "Price", "Status"].map(h => <th key={h} style={td}>{h}</th>)}</tr></thead>
            <tbody>{filtered.map(m => <tr key={m.id}><td style={td}>{m.id}</td><td style={td}>{m.name}</td><td style={td}>{m.category}</td><td style={td}>{m.menu}</td><td style={td}>{m.size}</td><td style={td}>{m.price}</td><td style={td}><span style={{ background: "#dcfce7", padding: "4px 10px", borderRadius: 20 }}>{m.status}</span></td></tr>)}</tbody>
        </table></div>}
    </div>
}
