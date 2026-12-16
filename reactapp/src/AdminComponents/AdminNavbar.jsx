import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const AdminNavbar = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Admin";
  const role = localStorage.getItem("role") || "Admin";
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
        <span className="navbar-brand fw-bold">EventHive Admin</span>
        <div className="ms-auto d-flex align-items-center gap-2">
          <span className="badge bg-secondary fw-bold">
            {userName} / {role}
          </span>
          <button
            className="btn btn-danger btn-sm"
            onClick={() => setShowLogoutModal(true)}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Logout</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowLogoutModal(false)}
                ></button>
              </div>
              <div className="modal-body text-center">
                <p className="mb-0">
                  Are you sure you want to logout?
                </p>
              </div>
              <div className="modal-footer justify-content-center">
              <button
                  className="btn btn-danger btn-sm"
                  onClick={handleLogout}
                >
                  Yes
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setShowLogoutModal(false)}
                >
                  Cancel
                </button>

              </div>
            </div>
          </div>
        </div>
      )}


      {showLogoutModal && <div className="modal-backdrop fade show"></div>}
    </>
  );
};
export default AdminNavbar;