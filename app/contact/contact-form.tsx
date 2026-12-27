"use client";

import { useState } from "react";

const CONTACT_EMAIL = "nyasaleminerals@gmail.com";

const enquiryTypes = [
  "Cooperative membership",
  "Partnership or investment",
  "Equipment or processing",
  "Community concern",
  "General enquiry",
];

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("");

    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const organisation = String(data.get("organisation") ?? "").trim();
    const location = String(data.get("location") ?? "").trim();
    const type = String(data.get("type") ?? "").trim();
    const registration = String(data.get("registration") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    // Additional client-side length checks.
    if (
      name.length > 100 ||
      email.length > 254 ||
      organisation.length > 150 ||
      location.length > 150 ||
      message.length > 5000
    ) {
      setStatus("Some fields are too long. Please review your enquiry.");
      return;
    }

    const subject = `Website Enquiry: ${type}`;

    const body = [
      "NYASALE MINERALS & MINING ASSOCIATION",
      "Website Contact Enquiry",
      "",
      "CONTACT DETAILS",
      "------------------------------",
      `Full name: ${name}`,
      `Email address: ${email}`,
      `Organisation: ${organisation || "Not provided"}`,
      `Location: ${location || "Not provided"}`,
      "",
      "ENQUIRY DETAILS",
      "------------------------------",
      `Enquiry type: ${type}`,
      `Registration/licensing status: ${registration || "Not provided"}`,
      "",
      "MESSAGE",
      "------------------------------",
      message,
      "",
      "This enquiry was prepared through the Association website.",
    ].join("\n");

    const mailto = `mailto:${CONTACT_EMAIL}?${new URLSearchParams({
      subject,
      body,
    }).toString()}`;

    window.location.href = mailto;

    setStatus(
      "Your email application should open with your enquiry prepared. Please review and send it.",
    );
  }

  return (
    <form id="enquiry" onSubmit={handleSubmit}>
      <h2>Send an enquiry</h2>

      <p className="note">
        Complete the form below. Your email application will open with your
        enquiry ready to send.
      </p>

      <label htmlFor="name">Full name *</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Your full name"
        maxLength={100}
        autoComplete="name"
        required
      />

      <label htmlFor="email">Email address *</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="you@example.com"
        maxLength={254}
        autoComplete="email"
        required
      />

      <label htmlFor="organisation">Organisation / Cooperative</label>
      <input
        id="organisation"
        name="organisation"
        type="text"
        placeholder="Organisation or cooperative name"
        maxLength={150}
        autoComplete="organization"
      />

      <label htmlFor="location">Location</label>
      <input
        id="location"
        name="location"
        type="text"
        placeholder="District, province or town"
        maxLength={150}
        autoComplete="address-level2"
      />

      <label htmlFor="type">Enquiry type *</label>
      <select id="type" name="type" required defaultValue="">
        <option value="" disabled>
          Select enquiry type
        </option>
        {enquiryTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <label htmlFor="registration">
        Registration / licensing status
      </label>
      <select
        id="registration"
        name="registration"
        defaultValue=""
      >
        <option value="">Select status (optional)</option>
        <option value="Registered and licensed">
          Registered and licensed
        </option>
        <option value="Registered but not licensed">
          Registered but not licensed
        </option>
        <option value="Licensed but not registered">
          Licensed but not registered
        </option>
        <option value="Registration or licensing in progress">
          Registration or licensing in progress
        </option>
        <option value="Not yet registered">
          Not yet registered
        </option>
        <option value="Not applicable">Not applicable</option>
      </select>

      <label htmlFor="message">Your message *</label>
      <textarea
        id="message"
        name="message"
        placeholder="Tell us how we can help..."
        rows={6}
        maxLength={5000}
        required
      />

      <button type="submit" className="btn">
        Prepare email enquiry
      </button>

      <p id="status" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}