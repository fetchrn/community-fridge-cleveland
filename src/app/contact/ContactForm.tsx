"use client";

import { useState } from "react";

const SUBJECT_OPTIONS = [
  "General Question",
  "Volunteering",
  "Donating",
  "Partnership / Sponsorship",
  "Host a Fridge",
  "Media / Press",
  "Other",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">&#10003;</div>
        <h3 className="font-heading text-2xl font-bold text-green-primary mb-2">
          Message sent!
        </h3>
        <p className="text-text-medium">
          We&rsquo;ll get back to you within 24&ndash;48 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={() => {
        // In a real deployment, you'd handle this with fetch()
        // For now, we just show the success state
        setTimeout(() => setSubmitted(true), 100);
      }}
      className="space-y-5"
    >
      {/* Web3Forms access key */}
      <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY" />

      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-text-dark mb-1.5"
        >
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          placeholder="Your name"
          className="w-full rounded-xl border border-bg-oat bg-bg-cream/50 px-4 py-3 text-text-dark placeholder:text-text-medium/50 focus:outline-none focus:ring-2 focus:ring-green-primary/40 focus:border-green-primary transition-colors"
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-text-dark mb-1.5"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          placeholder="you@example.com"
          className="w-full rounded-xl border border-bg-oat bg-bg-cream/50 px-4 py-3 text-text-dark placeholder:text-text-medium/50 focus:outline-none focus:ring-2 focus:ring-green-primary/40 focus:border-green-primary transition-colors"
        />
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-text-dark mb-1.5"
        >
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          required
          defaultValue=""
          className="w-full rounded-xl border border-bg-oat bg-bg-cream/50 px-4 py-3 text-text-dark focus:outline-none focus:ring-2 focus:ring-green-primary/40 focus:border-green-primary transition-colors appearance-none cursor-pointer"
        >
          <option value="" disabled>
            What&rsquo;s this about?
          </option>
          {SUBJECT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-text-dark mb-1.5"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us what's on your mind..."
          className="w-full rounded-xl border border-bg-oat bg-bg-cream/50 px-4 py-3 text-text-dark placeholder:text-text-medium/50 focus:outline-none focus:ring-2 focus:ring-green-primary/40 focus:border-green-primary transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full sm:w-auto bg-amber text-white font-semibold rounded-[100px] px-8 py-3 text-lg hover:brightness-110 active:brightness-95 transition-all cursor-pointer"
      >
        Send It
      </button>
    </form>
  );
}
