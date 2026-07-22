"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form)),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <h1 className="font-display italic text-4xl mb-2">Visit us</h1>
      <p className="text-muted mb-10">
        418 Elm Street, Riverside, CA 92501 · (951) 555-0148
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm text-muted mb-1">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="w-full bg-bg-alt border border-bg-raised rounded-lg px-4 py-2 focus:border-brass outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm text-muted mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full bg-bg-alt border border-bg-raised rounded-lg px-4 py-2 focus:border-brass outline-none"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm text-muted mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            className="w-full bg-bg-alt border border-bg-raised rounded-lg px-4 py-2 focus:border-brass outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="px-6 py-3 rounded-full bg-brass text-bg font-medium hover:bg-brass-dim transition-colors disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        {status === "sent" && (
          <p className="text-sage text-sm">Sent — we&rsquo;ll get back to you soon.</p>
        )}
        {status === "error" && (
          <p className="text-rust text-sm">
            Something went wrong. Try again, or call us directly.
          </p>
        )}
      </form>
    </div>
  );
}
