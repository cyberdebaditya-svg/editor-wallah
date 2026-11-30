"use client";

import { useState } from "react";

const editors = [
  {
    id: 1,
    name: "Sample Editor 1",
    level: "Pro",
    price: 1500,
    bio: "Sample profile. Real editors will appear here soon.",
    whatsapp: "919999999999",
  },
  {
    id: 2,
    name: "Sample Editor 2",
    level: "Intermediate",
    price: 700,
    bio: "Sample profile. Real editors will appear here soon.",
    whatsapp: "919999999999",
  },
  {
    id: 3,
    name: "Sample Editor 3",
    level: "Beginner",
    price: 300,
    bio: "Sample profile. Real editors will appear here soon.",
    whatsapp: "919999999999",
  },
];

export default function EditorsPage() {
  const [level, setLevel] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

  const filtered = editors.filter((e) => {
    const levelOk = level === "All" || e.level === level;
    const priceOk = maxPrice === "" || e.price <= Number(maxPrice);
    return levelOk && priceOk;
  });

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-900">Find an Editor</h1>

      <div className="mt-6 flex flex-wrap gap-4">
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900"
        >
          <option value="All">All experience levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Pro">Pro</option>
        </select>

        <input
          type="number"
          placeholder="Max price (₹)"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900"
        />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((e) => (
          <div key={e.id} className="rounded-xl bg-white p-5 shadow">
            <h2 className="text-xl font-semibold text-gray-900">{e.name}</h2>
            <p className="mt-1 text-sm text-blue-600">{e.level}</p>
            <p className="mt-3 text-gray-600">{e.bio}</p>
            <p className="mt-3 font-bold text-gray-900">From ₹{e.price} per video</p>
            <a
              href={`https://wa.me/${e.whatsapp}`}
              target="_blank"
              className="mt-4 inline-block rounded-lg bg-green-600 px-4 py-2 font-semibold text-white"
            >
              Chat on WhatsApp
            </a>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-gray-600">No editors match your filters.</p>
        )}
      </div>
    </main>
  );
}
