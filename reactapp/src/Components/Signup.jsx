import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../apiConfig";
import "./Signup.css";
export default function Signup() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [values, setValues] = useState({
    Username: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    role: state?.allowedRole === "organizer" ? "Organizer" : state?.allowedRole === "attendee" ? "Attendee" : "",
  });
  const [touched, setTouched] = useState({
    Username: false,
    email: false,
    mobile: false,
    password: false,
    confirmPassword: false,
    role: false,
  });
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  const mobileRegex = /^[6-9]\d{9}$/;
  const strongPasswordRegex =
    /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
  const errors = {
    Username: !values.Username
      ? "User Name is required"
      : values.Username.trim().length < 3
        ? "User name must be at least 3 characters"
        : !/^[a-zA-Z0-9@._+\-]{3,30}$/.test(values.Username)
          ? "Use 3–30 letters, digits or @ . _ + - without spaces"
          : "",
    email: !values.email
      ? "Email is required"
      : !emailRegex.test(values.email)
        ? "Please enter a valid email address"
        : "",
    mobile: !values.mobile
      ? "Mobile number is required"
      : !mobileRegex.test(values.mobile)
        ? "Enter a valid 10-digit mobile starting with 6-9"
        : "",
    password: !values.password
      ? "Password is required"
      : !strongPasswordRegex.test(values.password)
        ? "At least 8 characters with letters and numbers"
        : "",
    confirmPassword: !values.confirmPassword
      ? "Confirm Password is required"
      : values.confirmPassword !== values.password
        ? "Passwords do not match"
        : "",
    role: !values.role ? "Please select a role" : "",
  };
  const isFieldInvalid = (name) =>
    (touched[name] || submitted) && Boolean(errors[name]);
  const isFieldValid = (name) =>
    (touched[name] || submitted) && !errors[name] && values[name] !== "";
  const isFormValid = Object.values(errors).every((e) => e === "");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!isFormValid || saving) return;
    setSaving(true);
    try {
      const payload = {
        Username: values.Username,
        Email: values.email,
        MobileNumber: values.mobile,
        Password: values.password,
        UserRole: values.role,
      };
      await api.post("/api/register", payload);
      setShowSuccessModal(true);
      setTimeout(() => {
        navigate("/login", { state, replace: true });
      }, 3000);
    } catch (error) {
      setSaving(false);
      alert(
        error.response?.data?.message ||
        "Signup failed. Please try again."
      );
    }
  };
  return (
    <>
      <div className={`page-content ${showSuccessModal ? "blur-background" : ""}`}>
        <div
          className="d-flex justify-content-center align-items-center"
          style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #dfe9f3, #ffffff)",
            padding: "20px",
            
          }}
        >
          <div
            className=" p-4 bg-white"
            style={{ width: "450px", borderRadius: "18px",boxShadow:"0 4px 12px rgba(90, 86, 214, 0.75)" }}
          >
            <div className="text-center mb-4">
              <Link className="d-inline-block mb-2" to="/">← Back to home</Link>
              <h3 className="fw-bold" style={{ color: "#5a56d6" }}>
                Create Your Account
              </h3>
              <p className="text-muted mb-0">
                Join EventHive and explore amazing events!
              </p>
            </div>
            <form noValidate onSubmit={handleSubmit}>
           
              <div className="mb-3">
                <label className="form-label fw-semibold">User Name<span className="astricks">*</span></label>
                <input
                  type="text"
                  name="Username"
                  className={`form-control ${isFieldInvalid("Username")
                    ? "is-invalid"
                    : isFieldValid("Username")
                      ? "is-valid"
                      : ""
                    }`}
                  placeholder="Choose a username without spaces"
                  value={values.Username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <div className="invalid-feedback">{errors.Username}</div>
              </div>
              {/* Email */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Email<span className="astricks">*</span></label>
                <input
                  type="email"
                  name="email"
                  className={`form-control ${isFieldInvalid("email")
                    ? "is-invalid"
                    : isFieldValid("email")
                      ? "is-valid"
                      : ""
                    }`}
                  placeholder="Enter your email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <div className="invalid-feedback">{errors.email}</div>
              </div>
              {/* Mobile */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Mobile Number<span className="astricks">*</span></label>
                <input
                  type="text"
                  name="mobile"
                  maxLength={10}
                  className={`form-control ${isFieldInvalid("mobile")
                    ? "is-invalid"
                    : isFieldValid("mobile")
                      ? "is-valid"
                      : ""
                    }`}
                  placeholder="Enter mobile number"
                  value={values.mobile}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <div className="invalid-feedback">{errors.mobile}</div>
              </div>
              {/* Password */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Password<span className="astricks">*</span></label>
                <input
                  type="password"
                  name="password"
                  className={`form-control ${isFieldInvalid("password")
                    ? "is-invalid"
                    : isFieldValid("password")
                      ? "is-valid"
                      : ""
                    }`}
                  placeholder="Create a password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
               
                <div className="invalid-feedback">{errors.password}</div>
              </div>
              {/* Confirm Password */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Confirm Password<span className="astricks">*</span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  className={`form-control ${isFieldInvalid("confirmPassword")
                    ? "is-invalid"
                    : isFieldValid("confirmPassword")
                      ? "is-valid"
                      : ""
                    }`}
                  placeholder="Re-enter your password"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <div className="invalid-feedback">
                  {errors.confirmPassword}
                </div>
              </div>
              
              <div className="mb-4">
                <label className="form-label fw-semibold">Select Role<span className="astricks">*</span></label>
                <select
                  name="role"
                  className={`form-select ${isFieldInvalid("role")
                    ? "is-invalid"
                    : isFieldValid("role")
                      ? "is-valid"
                      : ""
                    }`}
                  value={values.role}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <option value="">Choose your role</option>
                  <option value="Attendee">Attendee</option>
                  <option value="Organizer">Organizer</option>
                </select>
                <div className="invalid-feedback">{errors.role}</div>
              </div>
              <button
                type="submit" disabled={saving}
                className="btn w-100 text-white fw-semibold"
                style={{
                  borderRadius: "10px",
                  background: "linear-gradient(90deg, #5a56d6, #7c58d9)",
                }}
              >
                Submit
              </button>
            </form>
            <p className="text-center mt-3">
              Already have an account?{" "}
              <Link to="/login" state={state} className="fw-semibold">
                Sign In
              </Link>
            </p>
          </div>
        </div>


        {/* SUCCESS MODAL */}
        
      </div>
      {showSuccessModal && (
          <div className="modal fade show d-block modal-backdrop-custom">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content text-center p-4">
                <div className="modal-body">
                  <i
                    className="bi bi-check-circle-fill mb-3"
                    style={{ fontSize: "3rem", color: "#28a745" }}
                  ></i>
                  <h5 className="fw-bold">
                    Account Successfully Created
                  </h5>
                  <p className="text-muted mb-0">
                    Redirecting to login page...
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
    </>
  );
}
