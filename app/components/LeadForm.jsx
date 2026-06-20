"use client";

import { useState } from "react";

const services = [
  "Property Sale",
  "Renting",
  "Purchase",
  "Collaboration",
  "Flat",
  "Plot",
  "Farm House",
  "Kothi"
];

export default function LeadForm() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Inquiry could not be sent");
      }

      event.currentTarget.reset();
      setStatus("success");
      setMessage("Thank you. Urban Hommes will contact you shortly.");
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <label>
        Full name
        <input name="name" type="text" placeholder="Your name" required />
      </label>
      <label>
        Phone number
        <input name="phone" type="tel" placeholder="Mobile number" required />
      </label>
      <label>
        Service needed
        <select name="service" required defaultValue="">
          <option value="" disabled>
            Select service
          </option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows="4"
          placeholder="Tell us about your property requirement"
        />
      </label>
      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send Inquiry"}
      </button>
      {message ? <p className={`form-status ${status}`}>{message}</p> : null}
    </form>
  );
}
