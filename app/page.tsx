import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
      <h1 className="text-5xl font-bold text-gray-900">Editor Wallah</h1>
      <p className="mt-4 text-xl text-gray-600">
        Hire the right video editor at the right price.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/editors"
          className="rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold"
        >
          I need an editor
        </Link>
        <Link
          href="/become-editor"
          className="rounded-lg border border-blue-600 px-6 py-3 text-blue-600 font-semibold"
        >
          I am an editor
        </Link>
      </div>
    </main>
  );
}