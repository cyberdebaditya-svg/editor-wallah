"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit() {
    setMessage("");

    if (!email.trim() || password.length < 6) {
      setMessage("Enter your email and a password of at least 6 characters.");
      return;
    }

    setLoading(true);

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });
      if (error) {
        setMessage(error.message);
        setLoading(false);
        return;
      }
      if (!data.session) {
        setMessage(
          "Account created. Please check your email to confirm it, then log in."
        );
        setLoading(false);
        return;
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setMessage(error.message);
        setLoading(false);
        return;
      }
    }

    setLoading(false);
    router.push("/my-profile");
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900";

  return (
    <main className="min-h-screen bg-[#f4f1e9] p-6">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-sm text-[#173b36] underline">
          Back to home
        </Link>

        <h1 className="mt-4 font-serif text-3xl font-bold text-[#173b36]">
          {mode === "login" ? "Editor Login" : "Create your account"}
        </h1>
        <p className="mt-2 text-gray-600">
          {mode === "login"
            ? "Log in to see or delete your profile."
            : "One account lets you create one editor profile."}
        </p>

        <div className="mt-6 flex flex-col gap-4">
          <input
            className={inputClass}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className={inputClass}
            type="password"
            placeholder="Password (at least 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {message && <p className="text-red-600">{message}</p>}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="rounded-lg bg-[#173b36] px-6 py-3 font-semibold text-white disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "Log in"
              : "Sign up"}
          </button>

          <button
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setMessage("");
            }}
            className="text-sm text-[#173b36] underline"
          >
            {mode === "login"
              ? "New here? Create an account"
              : "Already have an account? Log in"}
          </button>
        </div>
      </div>
    </main>
  );
}