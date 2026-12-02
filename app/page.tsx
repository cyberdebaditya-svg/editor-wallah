import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center bg-[#f4f1e9] p-6 text-center">
      <Link
        href="/login"
        className="absolute right-6 top-6 rounded-lg border border-[#173b36] px-4 py-2 text-sm font-semibold text-[#173b36]"
      >
        Editor Login
      </Link>

      <Image
        src="/logo-circle.png"
        alt="Editor Wallah logo"
        width={140}
        height={140}
        priority
      />
      <h1 className="mt-6 font-serif text-5xl font-bold text-[#173b36]">
        Editor Wallah
      </h1>
      <div className="mt-4 h-0.5 w-24 bg-[#d9b66f]" />
      <p className="mt-4 text-xl text-[#173b36]/70">
        Har project ka sahi editor
      </p>
      <p className="mt-2 text-gray-600">
        Hire the right video editor at the right price.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/editors"
          className="rounded-lg bg-[#173b36] px-6 py-3 font-semibold text-white"
        >
          I need an editor
        </Link>
        <Link
          href="/become-editor"
          className="rounded-lg border border-[#173b36] px-6 py-3 font-semibold text-[#173b36]"
        >
          I am an editor
        </Link>
      </div>
    </main>
  );
}