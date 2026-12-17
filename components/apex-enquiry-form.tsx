"use client";

import { useState, type FormEvent } from "react";

export default function ApexEnquiryForm() {
  const [confirmation, setConfirmation] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");

    setConfirmation(
      `Thanks${typeof name === "string" && name.trim() ? `, ${name.trim()}` : ""}. Your sample enquiry is ready. This demonstration does not send or store form details.`,
    );
    event.currentTarget.reset();
  }

  return (
    <form className="apex-form" onSubmit={handleSubmit}>
      <div className="apex-form__grid">
        <label>
          Your name
          <input autoComplete="name" name="name" placeholder="Alex Morgan" required />
        </label>
        <label>
          Email address
          <input
            autoComplete="email"
            name="email"
            placeholder="alex@example.com"
            required
            type="email"
          />
        </label>
        <label>
          I&apos;m interested in
          <select defaultValue="" name="interest" required>
            <option disabled value="">Choose an option</option>
            <option>Finding a vehicle</option>
            <option>Booking a viewing</option>
            <option>General enquiry</option>
          </select>
        </label>
        <label>
          Preferred contact
          <select defaultValue="Email" name="contact">
            <option>Email</option>
            <option>Phone</option>
          </select>
        </label>
      </div>
      <label>
        A little more detail
        <textarea
          name="message"
          placeholder="Tell us what you have in mind..."
          rows={4}
          required
        />
      </label>
      <div className="apex-form__submit">
        <p>Demo form only. No message is sent or saved.</p>
        <button className="apex-button apex-button--light" type="submit">
          Prepare enquiry <span aria-hidden="true">↗</span>
        </button>
      </div>
      <p aria-live="polite" className="demo-form-status" role="status">
        {confirmation}
      </p>
    </form>
  );
}
