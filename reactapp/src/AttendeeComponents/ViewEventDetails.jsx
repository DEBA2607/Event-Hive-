import React, { useEffect, useMemo, useState } from "react";
import AttendeeNavbar from "./AttendeeNavbar";
import api from "../apiConfig";

const ViewEventDetails = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");
  const [search, setSearch] = useState("");

  const getEventId = (event) =>
    String(event?.id ?? event?._id ?? event?.eventId ?? "");

  const normalize = (raw) => {
    const id = getEventId(raw);
    return {
      id,
      eventImage:
        raw?.eventImage,
      title: raw?.title || raw?.name || "Untitled",
      category: raw?.category?.name || raw?.category || raw?.type || "Uncategorized",
      price: raw?.price ?? raw?.ticketPrice ?? raw?.amount ?? raw?.cost ?? null,
      description: raw?.description || raw?.details || "—",
      _raw: raw,
    };
  };

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/api/Event");
        const list = Array.isArray(res.data) ? res.data : res.data?.items || [];
        setEvents(list.map(normalize));
        setErrMsg("");
      } catch (e) {
        console.log("LOAD EVENTS ERROR:", e);
        setErrMsg(e?.response?.data?.message || "Failed to load events.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return events;
    return events.filter(
      (e) =>
        e.title.toLowerCase().includes(q) || e.category.toLowerCase().includes(q)
    );
  }, [events, search]);

  return (
    <>
      <AttendeeNavbar />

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
              <h2 className="h3 mb-1">Available Events</h2>
              
            </div>

            <span className="badge bg-light text-dark fs-6">
              Total: <strong className="ms-1">{events.length}</strong>
            </span>
          </div>
        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search events by title or category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search events"
          />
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
                        <th scope="col">Image</th>
                        <th scope="col">Title</th>
                        <th scope="col">Category</th>
                        <th scope="col">Ticket Price</th>
                        <th scope="col" style={{ minWidth: 240 }}>
                          Description
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {filtered.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="text-center py-5">
                            <div className="display-6 mb-2">😕</div>
                            <div className="fw-semibold">No matching events found</div>
                            <div className="text-secondary small">
                              Try clearing the search or check back later.
                            </div>
                          </td>
                        </tr>
                      ) : (
                        filtered.map((event) => (
                          <tr key={event.id || `${event.title}-${event.category}`}>
                            <td>
                              <img
                                src={event.eventImage}
                                alt="event"
                                className="rounded-3 object-fit-cover border"
                                style={{
                                  width: 64,
                                  height: 64,
                                  borderColor: "#e9ecef",
                                  objectFit: "cover",
                                }}
                              />
                            </td>

                            <td className="fw-semibold">
                              <div className="d-flex align-items-center gap-2">
                                <span className="text-body">{event.title}</span>
                               
                              </div>
                            </td>

                            <td>
                              <span className="badge rounded-pill text-bg-warning text-dark">
                                {event.category}
                              </span>
                            </td>

                            <td className="fw-bold text-success">
                              {formatPrice(event.price)}
                            </td>

                            <td className="text-secondary">{event.description}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>

        <p className="text-center text-secondary small mt-3 mb-0">
          Tip: Use the search box to quickly filter by title or category.
        </p>
      </div>
    </>
  );
};

export default ViewEventDetails;
