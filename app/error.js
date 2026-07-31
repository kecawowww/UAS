"use client";

export default function Error({ error, reset }) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-semibold mb-2">Terjadi Kesalahan</h1>
      <p className="text-gray-500 mb-6">Maaf, ada yang tidak beres. Coba lagi.</p>
      <button
        onClick={() => reset()}
        className="bg-black text-white rounded px-4 py-2"
      >
        Coba Lagi
      </button>
    </main>
  );
}