import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AttendeeNavbar.css";
const AttendeeNavbar = () => {
  const [showModal, setShowModal] = useState(false);
  const[name,setName]= useState("");
  const[role,setRole]= useState("");
  const navigate = useNavigate();
  const handleLogoutClick = () => {
    setShowModal(true);
  };
  const handleCancel = () => {
    setShowModal(false);
  };
  const handleConfirmLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    setShowModal(false);
    navigate("/");
  };
  useEffect(() => {
    const storedName= localStorage.getItem("userName");
    if(storedName){
      setName(storedName);
    }
    const storedRole= localStorage.getItem("role");
    if(storedRole){
      setRole(storedRole);
    }
  }, [])
  
  return (
    <>
      <div className="navbar">
        <div className="navbar-left">
          <h2 className="logo">EventHive</h2>
        </div>
        <div className="navbar-right">
          <span className="user-text">{name} / {role}</span>
          <a href="/home/attendee">Home</a>
          <a href="/eventattendee">Events</a>
          <button className="logout-btn" onClick={handleLogoutClick}>
            Logout
          </button>
        </div>
      </div>
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Logout</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleCancel}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to logout?</p>
              </div>
              <div className="modal-footer">

                <button
                  className="btn btn-danger"
                  onClick={handleConfirmLogout}
                >
                  Yes, Logout
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default AttendeeNavbar;
