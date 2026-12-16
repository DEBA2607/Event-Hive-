import React, { useState ,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./OrganizerNavbar.css"

const OrganizerNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const[name,setName] = useState("");
  const[role,setRole] = useState("");
  const handleLogout = () => {
    localStorage.removeItem("token");
    
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    navigate("/");
  };
  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) {
      setName(storedName);
    }
    const storedRole = localStorage.getItem("role");
    if (storedRole) {
      setRole(storedRole);
    }
  }, []);
  

  return (
    <>
      {/* NAVBAR */}
      <div className="navbar bg-success text-white px-4 d-flex justify-content-between align-items-center">
        <h4 className="mb-0">EventHive</h4>
        <div className="organizer-links d-flex align-items-center gap-3">
          <span>{name} / {role}</span>
          <a href="/home/organizer" className="text-white text-decoration-none">
            Home
          </a>
           
          <div className="dropdown" onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
          }} onKeyDown={e => { if (e.key === "Escape") setMenuOpen(false); }}>
            <button type="button" className="dropdown-title" aria-expanded={menuOpen}
              onClick={() => setMenuOpen(open => !open)}>Event ▾</button>
            <div className={menuOpen ? "dropdown-menu show" : "dropdown-menu"}>
              <a className='text-black' href='/eventForm/addevents'>Create Event</a> 
              <a className='text-black' href='/eventdetails'>Manage Events</a>
            </div>
           </div>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => setShowLogoutModal(true)}
          >
            Logout
          </button>
        </div>
      </div>

      {showLogoutModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Logout</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowLogoutModal(false)}>
                </button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to logout?</p>
              </div>
              <div className="modal-footer">
                
                <button
                  className="btn btn-danger"
                  onClick={handleLogout}
                >
                  Yes, Logout
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowLogoutModal(false)}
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

export default OrganizerNavbar;
