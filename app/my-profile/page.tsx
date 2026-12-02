"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

type Profile = {
  id: string;
  name: string;
  level: string;
  price: number;
  whatsapp: string;
  sample_link: string | null;
  bio: string | null;
};

export default function MyProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      if (!user) {
        router.replace("/login");
        return;
      }

      setEmail(user.email ?? "");

      const { data, error: loadError } = await supabase
        .from("editors")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (loadError) {
        setError(loadError.message);
      } else {
        setProfile(data);
      }
      setLoading(false);
    }

    load();
  }, [router]);

  async function handleDelete() {
    if (!profile) return;
    const sure = window.confirm("Delete your profile? This cannot be undone.");
    if (!sure) return;

    const { error: deleteError } = await supabase
      .from("editors")
      .delete()
      .eq("id", profile.id);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    setProfile(null);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f4f1e9] p-6">
        <p className="text-gray-600">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f1e9] p-6">
      <div className="mx-auto max-w-lg">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm text-[#173b36] underline">
            Back to home
          </Link>
          <button
            onClick={handleLogout}
            className="text-sm text-[#173b36] underline"
          >
            Log out
          </button>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-bold text-[#173b36]">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-gray-600">Logged in as {email}</p>

        {error && <p className="mt-4 text-red-600">{error}</p>}

        {profile ? (
          <div className="mt-6 rounded-xl bg-white p-5 shadow">
            <h2 className="text-xl font-semibold text-gray-900">
              {profile.name}
            </h2>
            <p className="mt-1 text-sm text-[#173b36]">{profile.level}</p>
            {profile.bio && <p className="mt-3 text-gray-600">{profile.bio}</p>}
            <p className="mt-3 font-bold text-gray-900">
              From ₹{profile.price} per video
            </p>
            <p className="mt-2 text-sm text-gray-600">
              WhatsApp: {profile.whatsapp}
            </p>
            {profile.sample_link && (
              <a
                href={profile.sample_link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-[#173b36] underline"
              >
                Sample work
              </a>
            )}
            <div className="mt-5">
              <button
                onClick={handleDelete}
                className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white"
              >
                Delete my profile
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-xl bg-white p-5 shadow">
            <p className="text-gray-700">You don't have a profile yet.</p>
            <Link
              href="/become-editor"
              className="mt-4 inline-block rounded-lg bg-[#173b36] px-4 py-2 font-semibold text-white"
            >
              Create my profile
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}