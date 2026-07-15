import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

const DashboardLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [sidebarOpen, setSidebarOpen] = useState(true);

    const menuItems = [
        { name: "Dashboard", path: "/dashboard", icon: "🏠" },
        { name: "Orders", path: "/orders", icon: "📦" },
        { name: "Payments", path: "/payments", icon: "💳" },
        { name: "Menu", path: "/menu", icon: "🍽️" },
        { name: "Analytics", path: "/analytics", icon: "📊" },
    ];

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <>
            <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:'Segoe UI',sans-serif;
        }

        body{
          background:#f4f7fb;
        }

        .layout{
          display:flex;
          min-height:100vh;
        }

        .sidebar{
          width:${sidebarOpen ? "250px" : "70px"};
          background:#1e293b;
          color:white;
          transition:.3s;
          overflow:hidden;
        }

        .logo{
          text-align:center;
          padding:20px;
          font-size:22px;
          font-weight:bold;
          border-bottom:1px solid rgba(255,255,255,.1);
        }

        .menu{
          padding-top:20px;
        }

        .menu a{
          display:flex;
          align-items:center;
          gap:15px;
          padding:15px 20px;
          color:white;
          text-decoration:none;
          transition:.3s;
        }

        .menu a:hover{
          background:#2563eb;
        }

        .active{
          background:#2563eb;
        }

        .main{
          flex:1;
          display:flex;
          flex-direction:column;
        }

        .header{
          height:70px;
          background:white;
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:0 25px;
          box-shadow:0 2px 10px rgba(0,0,0,.08);
        }

        .toggle{
          cursor:pointer;
          font-size:24px;
        }

        .profile{
          display:flex;
          align-items:center;
          gap:15px;
        }

        .avatar{
          width:42px;
          height:42px;
          border-radius:50%;
          background:#2563eb;
          color:white;
          display:flex;
          align-items:center;
          justify-content:center;
          font-weight:bold;
        }

        .logout{
          border:none;
          background:#ef4444;
          color:white;
          padding:8px 16px;
          border-radius:8px;
          cursor:pointer;
        }

        .content{
          padding:25px;
        }

        @media(max-width:768px){

          .sidebar{
            position:fixed;
            height:100%;
            z-index:999;
          }

          .main{
            margin-left:${sidebarOpen ? "250px" : "70px"};
          }

        }
      `}</style>

            <div className="layout">

                {/* Sidebar */}

                <div className="sidebar">

                    <div className="logo">
                        {sidebarOpen ? "🍽️ Restaurant" : "🍽️"}
                    </div>

                    <div className="menu">

                        {menuItems.map((item) => (

                            <Link
                                key={item.path}
                                to={item.path}
                                className={
                                    location.pathname === item.path
                                        ? "active"
                                        : ""
                                }
                            >
                                <span>{item.icon}</span>

                                {sidebarOpen && <span>{item.name}</span>}

                            </Link>

                        ))}

                    </div>

                </div>

                {/* Main */}

                <div className="main">

                    {/* Header */}

                    <div className="header">

                        <div
                            className="toggle"
                            onClick={() =>
                                setSidebarOpen(!sidebarOpen)
                            }
                        >
                            ☰
                        </div>

                        <div className="profile">

                            <div className="avatar">
                                A
                            </div>

                            <button
                                className="logout"
                                onClick={logout}
                            >
                                Logout
                            </button>

                        </div>

                    </div>

                    {/* Page Content */}

                    <div className="content">

                        <Outlet />

                    </div>

                </div>

            </div>

        </>
    );
};

export default DashboardLayout;