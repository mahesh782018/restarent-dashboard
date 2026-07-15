import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <>
            <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:'Segoe UI',sans-serif;
        }

        .notfound-container{
          height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          background:linear-gradient(135deg,#2563eb,#1e3a8a);
          color:white;
          text-align:center;
          padding:20px;
        }

        .card{
          background:white;
          color:#1f2937;
          padding:50px;
          border-radius:20px;
          max-width:550px;
          width:100%;
          box-shadow:0 15px 40px rgba(0,0,0,.25);
        }

        .emoji{
          font-size:70px;
          margin-bottom:15px;
        }

        h1{
          font-size:90px;
          color:#2563eb;
          margin-bottom:10px;
        }

        h2{
          font-size:30px;
          margin-bottom:15px;
        }

        p{
          color:#6b7280;
          line-height:1.6;
          margin-bottom:30px;
        }

        .btn{
          display:inline-block;
          padding:14px 30px;
          background:#2563eb;
          color:white;
          text-decoration:none;
          border-radius:10px;
          font-weight:bold;
          transition:.3s;
        }

        .btn:hover{
          background:#1d4ed8;
          transform:translateY(-2px);
        }

        @media(max-width:600px){

          h1{
            font-size:70px;
          }

          h2{
            font-size:24px;
          }

          .card{
            padding:35px;
          }

        }
      `}</style>

            <div className="notfound-container">

                <div className="card">

                    <div className="emoji">🍽️</div>

                    <h1>404</h1>

                    <h2>Page Not Found</h2>

                    <p>
                        Sorry! The page you are looking for doesn't exist or has been moved.
                        Please return to the Restaurant Dashboard.
                    </p>

                    <Link to="/dashboard" className="btn">
                        ⬅ Back to Dashboard
                    </Link>

                </div>

            </div>
        </>
    );
};

export default NotFound;