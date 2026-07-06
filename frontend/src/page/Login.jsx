import { useState } from "react";
import axios from "axios";
import "./Login.css";

import { Link, useNavigate } from "react-router-dom";

import { useDispatch } from "react-redux";

import { loginSuccess } from "../redux/authSlice";

import Navbar from "../components/Navbar";

const Login = () => {

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  // =========================
  // LOGIN
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        {
          email,
          password
        }
      );

      console.log("LOGIN RESPONSE :", response.data);

      // =========================
      // STORE TOKEN
      // =========================

      // sessionStorage.setItem(
      //   "token",
      //   response.data.token
      // );

      // =========================
      // STORE USER DATA
      // =========================

        sessionStorage.setItem("token", response.data.token);
      sessionStorage.setItem("role", response.data.role);
      sessionStorage.setItem("userId", response.data.userId);
      sessionStorage.setItem("fullName", response.data.fullName);
      sessionStorage.setItem(
        "user",
        JSON.stringify({
          id: response.data.userId,
          fullName: response.data.fullName,
          role: response.data.role,
        })
      );

      // =========================
      // REDUX STORE
      // =========================

      dispatch(
        loginSuccess({
          user: {
            id: response.data.userId,
            fullName: response.data.fullName,
            role: response.data.role
          },
          token: response.data.token
        })
      );
      console.log(response.data);
      alert("Login Successful");

      // =========================
      // ROLE BASED REDIRECT
      // =========================

      const role = response.data.role;

      if (role === "PATIENT") {

        navigate("/patient/dashboard");

      }
      else if (role === "DOCTOR") {

        navigate("/doctor-dashboard");

      }
      else if (role === "ADMIN") {

        navigate("/admin/dashboard");

      }
      else {

        navigate("/");

      }

    } catch (error) {

      console.log(error);

      if (error.response) {

        alert(error.response.data);

      } else {

        alert("Server Error");

      }
    }
  };

  return (
    <>
      <Navbar />

      <div className="auth-container">

        {/* LEFT IMAGE */}

        <div className="auth-left">

          <img
            src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg"
            alt="login"
          />

        </div>

        {/* RIGHT FORM */}

        <div className="auth-right">

          <div className="auth-card">

            <h1>Welcome Back</h1>

            <p>Login to continue</p>

            <form onSubmit={handleSubmit}>

              {/* EMAIL */}

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

              {/* PASSWORD */}

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

              {/* BUTTON */}

              <button type="submit">

                Login

              </button>

            </form>

            {/* REGISTER */}

            <div className="auth-link">

              Don't have an account?

              <Link to="/register">
                {" "}Register
              </Link>

            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default Login;