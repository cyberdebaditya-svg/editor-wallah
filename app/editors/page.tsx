"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

type Editor = {
  id: string;
  name: string;
  level: string;
  price: number;
  whatsapp: string;
  sample_link: string | null;
  bio: string | null;
};

export default function EditorsPage() {
  const [editors, setEditors] = useState<Editor[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [level, setLevel] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    async function loadEditors() {
      const { data, error } = await supabase
        .from("editors")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setLoadError("Could not load editors: " + error.message);
      } else {
        setEditors(data ?? []);
      }
      setLoading(false);
    }

    loadEditors();
  }, []);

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

      {loading && <p className="mt-8 text-gray-600">Loading editors...</p>}
      {loadError && <p className="mt-8 text-red-600">{loadError}</p>}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((e) => (
          <div key={e.id} className="rounded-xl bg-white p-5 shadow">
            <h2 className="text-xl font-semibold text-gray-900">{e.name}</h2>
            <p className="mt-1 text-sm text-blue-600">{e.level}</p>
            {e.bio && <p className="mt-3 text-gray-600">{e.bio}</p>}
            <p className="mt-3 font-bold text-gray-900">
              From ₹{e.price} per video
            </p>
            {e.sample_link && (
              <a
                href={e.sample_link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-blue-600 underline"
              >
                See sample work
              </a>
            )}
            <div>
              <a
                href={`https://wa.me/${e.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg bg-green-600 px-4 py-2 font-semibold text-white"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        ))}
        {!loading && !loadError && filtered.length === 0 && (
          <p className="text-gray-600">No editors found yet.</p>
        )}
      </div>
    </main>
  );
}