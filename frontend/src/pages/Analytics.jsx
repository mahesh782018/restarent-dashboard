import React, { useEffect, useState } from "react";

export default function Analytics() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ orders: 120, revenue: 12450, payments: 98, items: 45 });
    useEffect(() => { setTimeout(() => setLoading(false), 500) }, []);
    const card = { background: "#fff", padding: 20, borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,.1)", flex: "1" };
    return <div style={{ padding: 24, fontFamily: "Segoe UI", background: "#f5f7fb", minHeight: "100vh" }}>
        <h1>Analytics Dashboard</h1>
        {loading ? <p>Loading analytics...</p> : <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16, marginTop: 20 }}>
                <div style={card}><h3>Total Orders</h3><h2>{stats.orders}</h2></div>
                <div style={card}><h3>Total Revenue</h3><h2>${stats.revenue}</h2></div>
                <div style={card}><h3>Total Payments</h3><h2>{stats.payments}</h2></div>
                <div style={card}><h3>Menu Items</h3><h2>{stats.items}</h2></div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 30 }}>
                <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}>
                    <h3>Revenue Progress</h3>
                    <progress value="80" max="100" style={{ width: "100%" }}></progress>
                    <p>$12,450 of $15,000 Target</p>
                </div>

                <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}>
                    <h3>Completed Orders</h3>
                    <progress value="95" max="100" style={{ width: "100%" }}></progress>
                    <p>95% Completed</p>
                </div>

                <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}>
                    <h3>Payment Distribution</h3>
                    <p>💳 Card : 60%</p>
                    <p>💵 Cash : 40%</p>
                </div>

                <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}>
                    <h3>Menu Categories</h3>
                    <p>🍽️ Food : 70%</p>
                    <p>🥤 Drinks : 30%</p>
                </div>
            </div>
        </>}
    </div>
}
