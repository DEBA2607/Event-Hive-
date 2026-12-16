import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "../apiConfig";
import { homeFor } from "../session";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Login.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitted, setSubmitted] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const navigate = useNavigate();
  const { state } = useLocation();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  const errors = {
    email: !values.email
      ? "Email is required"
      : !emailRegex.test(values.email)
      ? "Please enter a valid email address"
      : "",
    password: !values.password
      ? "Password is required"
      : values.password.length < 8
      ? "Password must be at least 8 characters"
      : "",
  };

  const isFieldInvalid = (name) => (touched[name] || submitted) && Boolean(errors[name]);
  const isFormValid = !errors.email && !errors.password;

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
    if (!isFormValid) return;

    try {
      const res = await api.post("/api/login", {
        email: values.email,
        password: values.password,
      });

      const { token, role, userName, isApproved } = res.data; 

      if (role === "Organizer" && isApproved === false) {
        toast.info("Your account is pending admin approval.", {
          position: "top-center",
          autoClose: 2500,
        });


        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("userName", userName);

      setModalType("success");
      setModalMessage("Login successful! Redirecting...");
      setShowModal(true);

      const resume = state?.allowedRole === role.toLowerCase() &&
        /^\/(?![\/\\])/.test(state.from);
      navigate(resume ? state.from : homeFor(role), { replace: true });
    } catch (error) {
      const status = error?.response?.status;
      const message = (error?.response?.data?.message || "").toLowerCase();

      const isPending =
        status === 403 ||
        message.includes("not approved") ||
        message.includes("pending") ||
        message.includes("awaiting") ||
        message.includes("approval");

      if (isPending) {
        toast.info("Your organizer account is pending admin approval.", {
          position: "top-center",
          autoClose: 2500,
        });

        return;
      }



      setModalType("error");
      setModalMessage(!status ? "Cannot reach Event Hive. Check your connection and try again."
        : status >= 500 ? "Event Hive is temporarily unavailable. Please try again."
        : "Invalid Email or Password");
      setShowModal(true);
    }
  };

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("session") === "expired") {
      toast.info("Your session expired. Please sign in again.", { toastId: "expired" });
    }
  }, []);

  return (
    <>
      <div className={`page-content ${showModal ? "blur-background" : ""}`}>
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f1f8e9 0%, #fffde7 100%)" }}
        >
          <div
            className="d-flex flex-column flex-lg-row"
            style={{
              width: "900px",
              borderRadius: "18px",
              background: "#fff",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(76, 175, 80, 0.75)",
            }}
          >
            <div
              className="p-4 d-flex flex-column justify-content-center text-white"
              style={{
                flex: 1,
                color: "white",
                background: "linear-gradient(135deg,#4caf50 0%,#8bc34a 45%,#ffc107 100%)",
              }}
            >
              <Link to="/" className="text-white mb-3">← Back to home</Link>
              <h2 className="fw-bold">EventHive</h2>
              <p style={{ maxWidth: "35ch", opacity: 0.95 }}>
                Discover and join amazing events happening around you. From
                workshops to concerts, find events that match your interests.
              </p>
            </div>


            <div className="p-4 d-flex flex-column justify-content-center" style={{ flex: 1.1 }}>
              <h3 className="text-center mb-4 fw-bold" style={{ color: "#5c8c3c" }}>
                Welcome Back
              </h3>
              {state?.allowedRole && <p className="text-center">Sign in as {state.allowedRole === "organizer" ? "an approved organizer" : "an " + state.allowedRole} to continue.</p>}
              <form noValidate onSubmit={handleSubmit}>

                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className={`form-control ${isFieldInvalid("email") ? "is-invalid" : ""}`}
                    style={{ borderRadius: "10px", background: "#eef9f0" }}
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <div className="invalid-feedback">{errors.email}</div>
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    className={`form-control ${isFieldInvalid("password") ? "is-invalid" : ""}`}
                    style={{ borderRadius: "10px", background: "#eef9f0" }}
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <div className="invalid-feedback">{errors.password}</div>
                </div>
                <button
                  type="submit"
                  className="btn w-100 text-white fw-semibold"
                  style={{
                    borderRadius: "12px",
                    background: "linear-gradient(90deg, #33a55b, #f0a625)",
                    opacity: isFormValid ? 1 : 0.9,
                  }}
                  disabled={!isFormValid && submitted}
                >
                  Login
                </button>
              </form>
              <p className="mt-3 text-center" style={{ fontSize: ".9rem" }}>
                New to EventHive? <Link to="/signup" state={state}>Create an account</Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer />

      {/* ===== MODAL (NO BLUR) ===== */}
      {showModal && (
        <div className="modal fade show d-block modal-backdrop-custom">
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content">
              <div
                className={`modal-header ${
                  modalType === "success" ? "bg-success" : "bg-danger"
                } text-white`}
              >
                <h5 className="modal-title">{modalType === "success" ? "Success" : "Error"}</h5>
              </div>
              <div className="modal-body text-center">
                <b>{modalMessage}</b>
                <div
                  className={`fs-1 mt-3 ${modalType === "success" ? "text-success" : "text-danger"}`}
                >
                  {modalType === "success" ? "✓" : "✕"}
                </div>
              </div>
              {modalType === "error" && (
                <div className="modal-footer justify-content-center">
                  <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    OK
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
