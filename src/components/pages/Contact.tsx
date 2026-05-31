import React, { useState } from "react";
import { Mail, CheckCircle, Send } from "lucide-react";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <article className="max-w-2xl mx-auto px-4 py-12" id="contact-page">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-red-500 text-white p-2 rounded-xl">
          <Mail className="w-6 h-6 border-none" />
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-950">
          Contact Us
        </h1>
      </div>

      <p className="text-sm text-gray-600 leading-relaxed mb-8">
        Have technical inquiries, feature suggestions, or business proposals? Drop us a line using this contact form, and our development staff will respond by email as soon as possible.
      </p>

      {submitted ? (
        <div className="bg-green-50 border border-green-200 p-8 rounded-2xl flex flex-col items-center text-center gap-4 animate-fade-in">
          <CheckCircle className="w-12 h-12 text-green-600 animate-bounce" />
          <div>
            <h3 className="text-lg font-bold text-gray-950">Thank you, {name}!</h3>
            <p className="text-sm text-gray-600 mt-1">
              Your message was delivered successfully. A support specialist will follow up at <strong>{email}</strong> shortly.
            </p>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setSubject("");
              setMessage("");
            }}
            className="mt-2 text-xs font-semibold text-red-500 hover:text-red-700 underline cursor-pointer"
          >
            Send another inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 bg-white border border-gray-150 p-6 md:p-8 rounded-3xl shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-650 uppercase tracking-widest mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-sm bg-gray-50 border border-gray-200 px-3.5 py-2 rounded-lg focus:outline-none focus:border-red-500"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-650 uppercase tracking-widest mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-sm bg-gray-50 border border-gray-200 px-3.5 py-2 rounded-lg focus:outline-none focus:border-red-500"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-650 uppercase tracking-widest mb-1.5">
              Subject Line
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full text-sm bg-gray-50 border border-gray-200 px-3.5 py-2 rounded-lg focus:outline-none focus:border-red-500"
              placeholder="How can we help?"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-650 uppercase tracking-widest mb-1.5">
              Message Contents *
            </label>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full text-sm bg-gray-50 border border-gray-200 p-3.5 rounded-lg focus:outline-none focus:border-red-500"
              placeholder="Express your requirements..."
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg bg-red-500 text-white hover:bg-red-600 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Send Message</span>
          </button>
        </form>
      )}
    </article>
  );
}
