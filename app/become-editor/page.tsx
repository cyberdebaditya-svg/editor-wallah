"use client";

import { useState } from "react";
import Link from "next/link";

export default function BecomeEditorPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gray-50 p-6 text-center flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-gray-900">Thank you!</h1>
        <p className="mt-3 text-gray-600">
          Profiles are not saved yet. We are still building this part.
        </p>
        <Link href="/" className="mt-6 text-blue-600 font-semibold">
          Back to home
        </Link>
      </main>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900";

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-lg">
        <h1 className="text-3xl font-bold text-gray-900">Join as an Editor</h1>
        <p className="mt-2 text-gray-600">
          Create your profile so clients can find and hire you.
        </p>

        <div className="mt-6 flex flex-col gap-4">
          <input className={inputClass} placeholder="Your name" />

          <select className={inputClass}>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Pro</option>
          </select>

          <input
            className={inputClass}
            type="number"
            placeholder="Starting price per video (₹)"
          />

          <input
            className={inputClass}
            placeholder="WhatsApp number (with 91, like 919876543210)"
          />

          <input
            className={inputClass}
            placeholder="Link to your sample work (YouTube or Instagram)"
          />

          <textarea
            className={inputClass}
            rows={4}
            placeholder="Short bio and experience"
          />

          <button
            onClick={handleSubmit}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold"
          >
            Create my profile
          </button>
        </div>
      </div>
    </main>
  );
}