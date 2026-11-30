"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

export default function BecomeEditorPage() {
  const [name, setName] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [price, setPrice] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [sampleLink, setSampleLink] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit() {
    setError("");

    if (!name.trim() || !price || !whatsapp.trim()) {
      setError("Please fill in your name, price and WhatsApp number.");
      return;
    }

    setLoading(true);

    const { error: insertError } = await supabase.from("editors").insert({
      name: name.trim(),
      level,
      price: Number(price),
      whatsapp: whatsapp.replace(/\D/g, ""),
      sample_link: sampleLink.trim(),
      bio: bio.trim(),
    });

    setLoading(false);

    if (insertError) {
      setError("Something went wrong: " + insertError.message);
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gray-50 p-6 text-center flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-gray-900">Profile created!</h1>
        <p className="mt-3 text-gray-600">
          Clients can now find you on Editor Wallah.
        </p>
        <Link href="/editors" className="mt-6 text-blue-600 font-semibold">
          See all editors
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
          <input
            className={inputClass}
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <select
            className={inputClass}
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Pro</option>
          </select>

          <input
            className={inputClass}
            type="number"
            placeholder="Starting price per video (₹)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            className={inputClass}
            placeholder="WhatsApp number (with 91, like 919876543210)"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
          />

          <input
            className={inputClass}
            placeholder="Link to your sample work (YouTube or Instagram)"
            value={sampleLink}
            onChange={(e) => setSampleLink(e.target.value)}
          />

          <textarea
            className={inputClass}
            rows={4}
            placeholder="Short bio and experience"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />

          <p className="text-sm text-gray-500">
            Your WhatsApp number will be visible to clients on your public
            profile.
          </p>

          {error && <p className="text-red-600">{error}</p>}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold disabled:opacity-50"
          >
            {loading ? "Saving..." : "Create my profile"}
          </button>
        </div>
      </div>
    </main>
  );
}