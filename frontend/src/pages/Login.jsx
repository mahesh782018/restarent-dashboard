import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    remember: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      // Replace this URL with your FastAPI backend
      const response = await axios.post(
        "http://127.0.0.1:5000/api/login",
        {
          username: form.username,
          password: form.password,
        }
      );

      localStorage.setItem("token", response.data.access_token);

      if (form.remember) {
        localStorage.setItem("rememberUser", form.username);
      }

      navigate("/dashboard");
    } catch (err) {
      setError("Invalid Username or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
        font-family:Segoe UI,sans-serif;
      }

      body{
        background:#0f172a;
      }

      .login-page{
        min-height:100vh;
        display:flex;
        justify-content:center;
        align-items:center;
        background:
        linear-gradient(rgba(15,23,42,.7),rgba(15,23,42,.7)),
        url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1500&q=80");
        background-size:cover;
        background-position:center;
      }

      .card{
        width:420px;
        backdrop-filter:blur(16px);
        background:rgba(255,255,255,.08);
        border:1px solid rgba(255,255,255,.15);
        border-radius:20px;
        padding:40px;
        color:white;
        box-shadow:0 25px 50px rgba(0,0,0,.35);
      }

      .logo{
        font-size:50px;
        text-align:center;
      }

      h1{
        text-align:center;
        margin-top:10px;
        font-size:28px;
      }

      .subtitle{
        text-align:center;
        color:#d1d5db;
        margin-top:8px;
        margin-bottom:35px;
      }

      label{
        display:block;
        margin-bottom:7px;
        font-weight:600;
      }

      .input{
        width:100%;
        padding:14px;
        border:none;
        outline:none;
        border-radius:10px;
        margin-bottom:20px;
        font-size:15px;
      }

      .password-box{
        position:relative;
      }

      .eye{
        position:absolute;
        right:15px;
        top:15px;
        cursor:pointer;
        color:#111827;
        font-size:14px;
      }

      .row{
        display:flex;
        justify-content:space-between;
        align-items:center;
        margin-bottom:25px;
        font-size:14px;
      }

      .row a{
        color:#38bdf8;
        text-decoration:none;
      }

      button{
        width:100%;
        padding:14px;
        border:none;
        border-radius:10px;
        cursor:pointer;
        background:#2563eb;
        color:white;
        font-size:16px;
        font-weight:bold;
        transition:.3s;
      }

      button:hover{
        background:#1d4ed8;
      }

      button:disabled{
        background:gray;
        cursor:not-allowed;
      }

      .error{
        background:#dc2626;
        padding:10px;
        border-radius:8px;
        margin-bottom:18px;
        text-align:center;
      }

      .footer{
        margin-top:30px;
        text-align:center;
        color:#d1d5db;
      }

      .footer span{
        color:#38bdf8;
      }

      @media(max-width:480px){
        .card{
          width:92%;
          padding:30px;
        }
      }
      `}</style>

      <div className="login-page">
        <div className="card">

          <div className="logo">🍽️</div>

          <h1>Restaurant Dashboard</h1>

          <div className="subtitle">
            Sign in to continue
          </div>

          {error && <div className="error">{error}</div>}

          <form onSubmit={handleSubmit}>

            <label>Username</label>

            <input
              className="input"
              type="text"
              name="username"
              placeholder="Enter Username"
              value={form.username}
              onChange={handleChange}
              required
            />

            <label>Password</label>

            <div className="password-box">

              <input
                className="input"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter Password"
                value={form.password}
                onChange={handleChange}
                required
              />

              <span
                className="eye"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "Hide" : "Show"}
              </span>

            </div>

            <div className="row">

              <label>

                <input
                  type="checkbox"
                  name="remember"
                  checked={form.remember}
                  onChange={handleChange}
                />

                {" "}Remember Me

              </label>

              <a href="/">Forgot Password?</a>

            </div>

            <button disabled={loading}>

              {loading ? "Signing In..." : "Login"}

            </button>

          </form>

          <div className="footer">

            © 2026 <span>Restaurant Dashboard</span>

          </div>

        </div>
      </div>
    </>
  );
};

export default Login;