import { useState } from "react";
import axios from "axios";
import "./Register.css"; // Uses your linked auth stylesheet
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "", // New explicit validation target track
    phone: "",
    age: "",
    gender: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🛠️ PASSWORD MATCH VALIDATION CHECK
    if (formData.password !== formData.confirmPassword) {
      alert("❌ Passwords do not match! Please verify your inputs.");
      return; // Abort submission immediately
    }

    try {
      const url = "http://localhost:8080/api/auth/register/patient";

      // Strip confirmPassword before posting so backend doesn't reject unknown JSON parameters
      const { fullName, email, password, phone, age, gender, address } = formData;
      const cleanPayload = { fullName, email, password, phone, age, gender, address };

      const response = await axios.post(
        url,
        cleanPayload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log(response.data);
      alert("🎉 Patient Registered Successfully!");

      // CLEAR FORM STATE VALUES
      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
        age: "",
        gender: "",
        address: "",
      });

      navigate("/login");

    } catch (error) {
      console.error("Registration runtime crash:", error);
      if (error.response) {
        alert(error.response.data.message || "Registration Failed");
      } else {
        alert("Server network interface unreachable.");
      }
    }
  };

  return (
    <>
      <Navbar />

      <div className="auth-container">
        {/* LEFT SIDE VECTOR GRAPHIC */}
        <div className="auth-left">
          <img
            src="https://img.freepik.com/free-vector/online-doctor-concept_52683-37473.jpg"
            alt="Secure Portal Registration Vector"
          />
        </div>

        {/* RIGHT SIDE FORM WORKSPACE */}
        <div className="auth-right register-scroll">
          <div className="auth-card register-card">
            
            <h1>Create Account</h1>
            <p className="text-muted text-uppercase small tracking-1">Patient Portal Registration</p>

            <form onSubmit={handleSubmit}>
              
              <div className="input-field-wrapper">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-field-wrapper">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* PASSWORD ROW */}
              <div className="input-field-wrapper">
                <input
                  type="password"
                  name="password"
                  placeholder="Create Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* RE-ENTER PASSWORD ROW */}
              <div className="input-field-wrapper">
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Re-enter Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <span className="text-danger small mt-1 d-block" style={{ fontSize: "12px", fontWeight: "500" }}>
                    <i className="bi bi-exclamation-triangle-fill me-1"></i>Passwords do not match
                  </span>
                )}
              </div>

              <div className="input-field-wrapper">
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="input-field-wrapper">
                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  value={formData.age}
                  onChange={handleChange}
                />
              </div>

              <div className="input-field-wrapper">
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="input-field-wrapper">
                <textarea
                  name="address"
                  placeholder="Residential Address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="2"
                ></textarea>
              </div>

              <button type="submit" className="auth-submit-btn">
                Register Secure Account
              </button>

            </form>

            {/* REDIRECT ACCESS LINK */}
            <div className="auth-link mt-3">
              Already have an account?
              <Link to="/login" className="ms-1 fw-bold text-decoration-none">
                Login here
              </Link>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Register;