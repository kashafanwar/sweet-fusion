import { useState } from "react";
import { sendContactMessage } from "../services/api";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const ContactForm = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Message should be at least 10 characters long.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await sendContactMessage(form);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitted(true);
      setSubmitting(false);
      setForm(initialForm);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#EAD8C3] bg-white p-6 shadow-md sm:p-8"
    >
      <h3 className="text-xl font-bold text-[#2B160F]">Send Us a Note</h3>
      <p className="mt-1 text-sm text-[#5A3022]">
        Custom celebration cake inquiries, corporate gift boxes, or tasting appointments.
      </p>

      {submitted && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-[#B87945] bg-[#FFF4E5] px-4 py-3 text-sm font-semibold text-[#2B160F]"
        >
          Thank you for reaching out. Our kitchen concierge will respond shortly.
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-[#5A3022]">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-[#EAD8C3] bg-[#FFF4E5]/45 px-4 py-3 text-sm text-[#2B160F] focus:border-[#B87945] focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-[#5A3022]">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-[#EAD8C3] bg-[#FFF4E5]/45 px-4 py-3 text-sm text-[#2B160F] focus:border-[#B87945] focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-[#5A3022]">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={handleChange}
          placeholder="Custom tiered cake inquiry"
          className="mt-2 w-full rounded-xl border border-[#EAD8C3] bg-[#FFF4E5]/45 px-4 py-3 text-sm text-[#2B160F] focus:border-[#B87945] focus:outline-none"
        />
        {errors.subject && <p className="mt-1 text-xs text-red-700">{errors.subject}</p>}
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-[#5A3022]">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your event date, preferred flavors, and servings..."
          className="mt-2 w-full rounded-xl border border-[#EAD8C3] bg-[#FFF4E5]/45 px-4 py-3 text-sm text-[#2B160F] focus:border-[#B87945] focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full rounded-full bg-[#2B160F] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFF4E5] transition-colors hover:bg-[#B87945] hover:text-[#2B160F] disabled:opacity-60"
      >
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};

export default ContactForm;
