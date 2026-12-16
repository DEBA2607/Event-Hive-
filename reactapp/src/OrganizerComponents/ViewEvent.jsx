import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ConfirmModel from "./ConfirmModel";
import OrganizerNavbar from "./OrganizerNavbar";
import api from "../apiConfig";

const ViewEvent = () => {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [show, setShow] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");

  const getEventId = (event) => String(event?.id ?? event?._id ?? event?.eventId ?? "");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/api/Event");
        const list = Array.isArray(res.data) ? res.data : (res.data?.items || []);
        setEvents(list);
        setErrMsg("");
      } catch (e) {
        setErrMsg(e.response?.data?.message || "Failed to load events.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const askDelete = (event) => {
    const id = getEventId(event);
    setDeleteId(id);
    setShow(true);
  };

  const deleteEvent = async () => {
    const id = deleteId;
    setShow(false);

    if (!id) return;

    try {
      await api.delete(`/api/Event/${id}`); 
      setEvents((prev) => prev.filter((ev) => getEventId(ev) !== String(id))); 
      setErrMsg("");
    } catch (e) {
      console.log("DELETE ERROR:", e);
      setErrMsg(e.response?.data?.message || "Failed to delete event.");
    } finally {
      setDeleteId(null);
    }
  };
  const formatPrice = (price) => {
    if (price === null || typeof price === "undefined" || price === "") return "—";
    if (typeof price === "string" && /[^\d.,]/.test(price)) return price;
    const n = Number(price);
    if (Number.isFinite(n)) {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
      }).format(n);
    }
    return String(price);
  };
  return (
    <>
     <div className={`page-content ${show ? "blur-background" : ""}`}>
      <OrganizerNavbar />

      <div className="container py-4">

        <div
          className="rounded-4 p-4 mb-4 text-white shadow-sm"
          style={{
            background:
              "linear-gradient(135deg, #6f42c1 0%, #0d6efd 50%, #20c997 100%)",
          }}
        >
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
            <div>
              <h2 className="h3 mb-1">🎉 Events</h2>
              <div className="opacity-75">
                Discover and manage your upcoming events
              </div>
            </div>

            <span className="badge bg-light text-dark fs-6">
              Total: <strong className="ms-1">{events.length}</strong>
            </span>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status" />
                <div className="mt-3 text-secondary">Loading events…</div>
              </div>
            ) : (
              <>
                {errMsg && (
                  <div className="alert alert-danger mb-3" role="alert">
                    {errMsg}
                  </div>
                )}

                <div className="table-responsive">
                  <table className="table table-hover table-striped align-middle mb-0">
                    <thead className="table-primary">
                      <tr>
                        <th scope="col" className="text-center">Image</th>
                        <th scope="col">Title</th>
                        <th scope="col">Category</th>
                        <th scope="col">Ticket Price</th>
                        <th scope="col" style={{ minWidth: 240 }}>
                          Description
                        </th>
                        <th scope="col" className="text-center">
                          Action
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {events.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="text-center py-5">
                            <div className="display-6 mb-2">😕</div>
                            <div className="fw-semibold">No events found</div>
                            <div className="text-secondary small">
                              Try adding a new event.
                            </div>
                          </td>
                        </tr>
                      ) : (
                        events.map((event, index) => {
                          const id = getEventId(event);

                          return (
                            <tr key={id || index}>
                              <td>
                                <img
                                  src={
                                    event.eventImage ||
                                    event.imageUrl 
                                  }
                                  alt="event"
                                  className="rounded-3 object-fit-cover "
                                  style={{
                                    width: 120,
                                    height:100,
                                    borderColor: "#e9ecef",
                                    paddingLeft:6,
                                  }}
                                />
                              </td>

                              <td className="fw-semibold">
                                <div className="d-flex align-items-center gap-2">
                                  <span className="text-body">
                                    {event.title || event.name || "Untitled"}
                                  </span>

                                
                                </div>
                              </td>

                              <td>
                                <span className="badge rounded-pill text-bg-warning text-dark">
                                  {event.category?.name ||
                                    event.category ||
                                    event.type ||
                                    "Uncategorized"}
                                </span>
                              </td>

                              <td className="fw-bold text-success">
                              {formatPrice(event.price ?? event.ticketPrice ?? "—")}
                              </td>

                              <td className="text-secondary">
                                {event.description || event.details || "—"}
                              </td>

                              <td className="text-end">
                                <div className="btn-group" role="group">
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-outline-info"
                                    onClick={() =>
                                      navigate("/eventForm/editForm", {
                                        state: { id },
                                      })
                                    }
                                  >
                                    EDIT
                                  </button>

                                  <button
                                    type="button"
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() => askDelete(event)} // open modal
                                  >
                                    DELETE
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>

        <p className="text-center text-secondary small mt-3 mb-0">
          Tip: Use the Edit button to update event details quickly.
        </p>
        </div>

        <ConfirmModel
          show={show}
          onConfirm={deleteEvent}
          onClose={() => setShow(false)}
        />
      </div>
    </>
  );
};

export default ViewEvent;