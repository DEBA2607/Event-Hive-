import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "./EventForm.css";
import api from '../apiConfig';
import OrganizerNavbar from "./OrganizerNavbar";

const EventForm = ({ mode }) => {

  const { id, eventId } = useParams();
  const location = useLocation();
  const effectiveId = id ?? eventId ?? location?.state?.id;

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "",
    ticketprice: "",
    description: "",
    eventimage: null,
    imagePreview: "",
    imageString: ""
  });

  const [errors, setErrors] = useState({});

  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");


  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result); // data URL
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });


  useEffect(() => {
    if (mode === "edit" && effectiveId) {
      (async () => {
        try {

          const { data } = await api.get(`/api/Event/${effectiveId}`);


          const ev =
            data?.event ??
            data?.data ??
            (Array.isArray(data) ? data[0] : data) ??
            {};


          const normalized = {
            title: ev?.title ?? "",
            category: ev?.category ?? "",
            ticketprice: ev?.ticketprice ?? ev?.ticketPrice ?? ev?.price ?? "",
            description: ev?.description ?? "",
            imageString: ev?.eventImage ?? ev?.image ?? ev?.imageUrl ?? ev?.image_string ?? ""
          };

          setForm((prev) => ({
            ...prev,
            title: normalized.title,
            category: normalized.category,
            ticketprice: String(normalized.ticketprice ?? ""),
            description: normalized.description,
            eventimage: normalized.eventImage,                    // no File on prefill
            imagePreview: normalized.imageString,
            imageString: normalized.imageString
          }));
        } catch (err) {
          const message =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to load event details.";
          setErrors((prev) => ({ ...prev, general: message }));
        }
      })();
    }
  }, [mode, effectiveId]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    const base64DataUrl = await fileToBase64(file);

    setForm({
      ...form,
      eventimage: file,
      imagePreview: previewUrl,
      imageString: base64DataUrl
    });
  };

  const validate = () => {
    let err = {};
    if (!form.title) err.title = "Title required";
    if (!form.category) err.category = "Category required";
    if (!form.ticketprice) err.ticketprice = "Price required";
    if (!form.description) err.description = "Description required";
    if (mode === "add" && !form.eventimage) err.eventimage = "Image required";
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }


    const payload = {
      title: form.title,
      category: form.category,
      description: form.description,

      ticketprice: form.ticketprice,
      ticketPrice: Number(form.ticketprice),
      price: Number(form.ticketprice),

      eventimage: form.imageString || "",
      image: form.imageString || "",
      imageUrl: form.imageString || ""
    };

    try {
      if (mode === "add") {
        await api.post("/api/Event", payload);
        setSuccessMessage("Event added successfully");
      } else {
        if (!effectiveId) {
          setErrors((prev) => ({ ...prev, general: "Missing event id for update." }));
          return;
        }
        await api.put(`/api/Event/${effectiveId}`, payload);
        setSuccessMessage("Event updated successfully");
      }
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        navigate("/eventdetails");
      }, 2000);
    }
    catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Something went wrong. Please try again.";
      setErrors((prev) => ({ ...prev, general: message }));
    }
  };

  return (
    <>
    <div className={`page-content ${showSuccess ? "blur-background" : ""}`}>
      <OrganizerNavbar />
      <div className="form-container">
        <button className="back-btn" onClick={() => navigate('/home/organizer')}>Back</button>

        <h2>{mode === "add" ? "Add New Event" : "Edit Event"}</h2>

        {errors.general && <p className="error">{errors.general}</p>}

        <form onSubmit={handleSubmit}>
          <label className="label-with-star">
            Event Title <span className="astricks">*</span>
          </label>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Event Title"
          />
          {errors.title && <p className="error">{errors.title}</p>}

          <label className="label-with-star">
            Category <span className="astricks">*</span>
          </label>

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="">Select a category</option>
            <option value="Conference">Conference</option>
            <option value="Workshop">Workshop</option>
            <option value="Seminar">Seminar</option>
            <option value="Festival">Festival</option>
            <option value="SportsEvent">Sports Event</option>
            <option value="Networking">Networking</option>
            <option value="Webinar">Webinar</option>
            <option value="Exhibition">Exhibition</option>
            <option value="CharityEvent">Charity Event</option>
          </select>

          {errors.category && <p className="error">{errors.category}</p>}

          <label className="label-with-star">
            Ticket Price <span className="astricks">*</span>
          </label>

          <input
            type="number"
            name="ticketprice"
            value={form.ticketprice}
            onChange={handleChange}
            placeholder="Ticket Price"
          />

          {errors.ticketprice && <p className="error">{errors.ticketprice}</p>}

          <label className="label-with-star">
            Description <span className="astricks">*</span>
          </label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Event Description(e.g. details,agenda,speakers....)"
          />
          {errors.description && <p className="error">{errors.description}</p>}

          <label className="label-with-star">
            Event Image {mode === "add" && <span className="astricks">*</span>}
          </label>

          <input type="file" accept="image/*" onChange={handleImageChange} />

          {form.imagePreview && (
            <div className="preview">
              <img src={form.imagePreview} alt="Preview" />
            </div>
          )}

          {errors.eventimage && <p className="error">{errors.eventimage}</p>}

          <button type="submit" className="submit-btn">
            {mode === "add" ? "Add Event" : "Update Event"}
          </button>
        </form>
      </div>
      </div>
      {showSuccess && (
        <div className="popup-overlay">
          <div className="popup success">
            <div className="tick">✓</div>
            <p>{successMessage}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default EventForm;