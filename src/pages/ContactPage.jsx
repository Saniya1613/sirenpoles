import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", organization: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="max-w-lg mx-auto py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8 text-center">Collaborate / Contact</h1>
      {submitted ? (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded p-6 text-center">
          Thank you for reaching out! We’ll be in touch soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded shadow p-6 space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required className="w-full border border-blue-100 rounded px-3 py-2" value={form.name} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="organization">Organization</label>
            <input type="text" id="organization" name="organization" className="w-full border border-blue-100 rounded px-3 py-2" value={form.organization} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required className="w-full border border-blue-100 rounded px-3 py-2" value={form.email} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="message">Message</label>
            <textarea id="message" name="message" required rows={4} className="w-full border border-blue-100 rounded px-3 py-2" value={form.message} onChange={handleChange} />
          </div>
          <button type="submit" className="w-full py-3 rounded bg-civic-blue text-white font-semibold hover:bg-civic-accent transition">Send Message</button>
        </form>
      )}
      <div className="mt-8 text-gray-600 text-center text-sm">
        For municipal governments, urban planners, campus security, and smart city researchers.
      </div>
    </div>
  );
}
