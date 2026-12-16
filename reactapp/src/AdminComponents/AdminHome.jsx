import React, { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";
import api from "../apiConfig";

const AdminHome = () => {

  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/admin/pending-organizers");
      setList(res.data || []);
      setErrMsg("");
    } catch (e) {
      setErrMsg(e?.response?.data?.message || "Failed to load pending organizers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const approve = async (id) => {
    try {
      await api.put(`/api/admin/approve-organizer/${id}`);
      setSuccessMsg("Organizer approved successfully!");
      setErrMsg("");
      load();
    } catch (e) {
      setErrMsg(e?.response?.data?.message || "Approval failed.");
      setSuccessMsg("");
    }
  };

  const reject = async (id) => {
    if (!window.confirm("Are you sure you want to reject this organizer?")) return;

    try {
      await api.delete(`/api/admin/reject-organizer/${id}`);
      setSuccessMsg("Organizer rejected successfully!");
      setErrMsg("");
      load();
    } catch (e) {
      setErrMsg(e?.response?.data?.message || "Reject failed.");
      setSuccessMsg("");
    }
  };

  return (
    <>
      <AdminNavbar />

      <div className="container py-4">
        <div className="rounded-4 p-4 mb-4 text-white shadow-sm"
          style={{
            background: "linear-gradient(135deg, #6f42c1 0%, #0d6efd 50%, #20c997 100%)",
          }}
        >
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <h2 className="h3 mb-1">🛡️ Organizer Approvals</h2>
              <div className="opacity-75">Approve or reject pending organizers</div>
            </div>

            <span className="badge bg-light text-dark fs-6">
              Pending: <strong className="ms-1">{list.length}</strong>
            </span>
          </div>
        </div>

        {successMsg && <div className="alert alert-success">{successMsg}</div>}
        {errMsg && <div className="alert alert-danger">{errMsg}</div>}

        <div className="card border-0 shadow-sm">
          <div className="card-body">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status" />
                <div className="mt-3 text-secondary">Loading organizers…</div>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover table-striped align-middle mb-0">
                  <thead className="table-primary">
                    <tr>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Mobile</th>
                      <th className="text-center">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {list.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center py-5">
                          <div className="display-6 mb-2">✅</div>
                          <div className="fw-semibold">No pending organizers</div>
                          <div className="text-secondary small">
                            All organizers are approved or none registered yet.
                          </div>
                        </td>
                      </tr>
                    ) : (
                      list.map((o) => (
                        <tr key={o.userId}>
                          <td className="fw-semibold">{o.username}</td>
                          <td>{o.email}</td>
                          <td>{o.mobileNumber}</td>

                          <td className="text-end">
                            <div className="btn-group" role="group">
                              {/* APPROVE */}
                              <button
                                className="btn btn-sm btn-success me-2"
                                onClick={() => approve(o.userId)}
                                title="Approve"
                              >
                                <i className="bi bi-check-lg"></i>
                              </button>
                              {/* REJECT */}
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => reject(o.userId)}
                                title="Reject"
                              >
                                <i className="bi bi-x-lg"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>


        <p className="text-center text-secondary small mt-3 mb-0">
          Tip: Organizers cannot login until you approve them.
        </p>
      </div>
    </>
  );
};

export default AdminHome;