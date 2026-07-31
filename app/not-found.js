import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold mb-2">404</h1>
      <p className="text-gray-500 mb-6">Halaman atau laporan yang kamu cari tidak ditemukan.</p>
      <Link href="/" className="bg-black text-white rounded px-4 py-2">
        Kembali ke Beranda
      </Link>
    </main>
  );
}