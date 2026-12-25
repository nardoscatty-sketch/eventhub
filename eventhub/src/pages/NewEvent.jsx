import { useState } from "react";
import { useNavigate } from "react-router";
import { getTodayString } from "../utils/dates.js";

const categories = ["Workshop", "Meetup", "Conference", "Social", "Other"];

const emptyForm = {
  name: "",
  date: "",
  location: "",
  category: "Workshop",
  description: "",
};

// Checks every field and returns an object with one message per bad field.
// An empty object means the form is valid.
const validate = (form) => {
  const errors = {};

  if (form.name.trim().length < 3) {
    errors.name = "Enter a name of at least 3 characters.";
  }

  if (form.date === "") {
    errors.date = "Choose a date.";
  } else if (form.date < getTodayString()) {
    errors.date = "The date cannot be in the past.";
  }

  if (form.location.trim() === "") {
    errors.location = "Enter where the event takes place.";
  }

  if (form.description.trim().length < 10) {
    errors.description = "Write a description of at least 10 characters.";
  }

  return errors;
};

function NewEvent({ onAdd }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm); // one object for all the fields
  const [errors, setErrors] = useState({});

  // One handler for every field: the input's name attribute says which one changed
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" }); // clear that field's message while typing
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // stop the page from reloading

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return; // invalid: stop here

    onAdd({
      id: "u-" + Date.now(),
      custom: true,
      name: form.name.trim(),
      date: form.date,
      location: form.location.trim(),
      category: form.category,
      description: form.description.trim(),
    });
    navigate("/"); // valid: go back to the list
  };

  return (
    <section className="form-page">
      <div className="page-heading">
        <h1>Add an event</h1>
        <p>Fill in the details. All fields are required.</p>
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Event name</label>
          <input
            id="name"
            name="name"
            type="text"
            className="input"
            value={form.name}
            onChange={handleChange}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="field-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            className="input"
            min={getTodayString()}
            value={form.date}
            onChange={handleChange}
            aria-invalid={errors.date ? "true" : "false"}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {errors.date && (
            <p id="date-error" className="field-error" role="alert">
              {errors.date}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            className="input"
            value={form.location}
            onChange={handleChange}
            aria-invalid={errors.location ? "true" : "false"}
            aria-describedby={errors.location ? "location-error" : undefined}
          />
          {errors.location && (
            <p id="location-error" className="field-error" role="alert">
              {errors.location}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            className="input"
            value={form.category}
            onChange={handleChange}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="5"
            className="input"
            value={form.description}
            onChange={handleChange}
            aria-invalid={errors.description ? "true" : "false"}
            aria-describedby={errors.description ? "description-error" : undefined}
          />
          {errors.description && (
            <p id="description-error" className="field-error" role="alert">
              {errors.description}
            </p>
          )}
        </div>

        <button type="submit" className="btn">
          Add event
        </button>
      </form>
    </section>
  );
}

export default NewEvent;
