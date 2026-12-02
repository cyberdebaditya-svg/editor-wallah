"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

export default function BecomeEditorPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);

  const [name, setName] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [price, setPrice] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [sampleLink, setSampleLink] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function check() {
      const { data } = await supabase.auth.getUser();
      const user = data.user;

      if (!user) {
        router.replace("/login");
        return;
      }

      const { data: existing } = await supabase
        .from("editors")
        .select("id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (existing) {
        router.replace("/my-profile");
        return;
      }

      setUserId(user.id);
      setChecking(false);
    }

    check();
  }, [router]);

  async function handleSubmit() {
    setError("");

    const digits = whatsapp.replace(/\D/g, "");

    if (!name.trim() || !price || digits.length < 10) {
      setError(
        "Please fill in your name, price and a valid WhatsApp number (with 91)."
      );
      return;
    }

    setLoading(true);

    const { error: insertError } = await supabase.from("editors").insert({
      user_id: userId,
      name: name.trim(),
      level,
      price: Number(price),
      whatsapp: digits,
      sample_link: sampleLink.trim(),
      bio: bio.trim(),
    });

    setLoading(false);

    if (insertError) {
      if (insertError.code === "23505") {
        setError(
          "This WhatsApp number is already used, or you already have a profile."
        );
      } else {
        setError("Something went wrong: " + insertError.message);
      }
      return;
    }

    router.push("/my-profile");
  }

  if (checking) {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <p className="text-gray-600">Loading...</p>
      </main>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900";

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-lg">
        <Link href="/my-profile" className="text-sm text-[#173b36] underline">
          Back to my profile
        </Link>

        <h1 className="mt-4 text-3xl font-bold text-gray-900">
          Join as an Editor
        </h1>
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
            profile. One number can be used for one profile only.
          </p>

          {error && <p className="text-red-600">{error}</p>}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="rounded-lg bg-[#173b36] px-6 py-3 font-semibold text-white disabled:opacity-50"
          >
            {loading ? "Saving..." : "Create my profile"}
          </button>
        </div>
      </div>
    </main>
  );
}