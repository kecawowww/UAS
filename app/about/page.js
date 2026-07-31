export default function AboutPage() {
  const faqs = [
    {
      q: "Apa itu temu.in?",
      a: "temu.in adalah platform untuk melaporkan dan mencari barang hilang atau ditemukan di lingkungan kampus.",
    },
    {
      q: "Apakah saya harus login untuk melihat laporan?",
      a: "Tidak. Siapa saja bisa melihat dan mencari daftar laporan. Login hanya dibutuhkan untuk membuat laporan, mengklaim barang, atau melihat notifikasi.",
    },
    {
      q: "Bagaimana cara mengklaim barang yang ditemukan?",
      a: "Buka halaman detail laporan, isi form klaim dengan menjelaskan ciri-ciri atau bukti kepemilikan barang tersebut. Pemilik laporan akan meninjau dan menerima atau menolak klaim kamu.",
    },
    {
      q: "Apa yang terjadi setelah klaim diterima?",
      a: "Status laporan berubah menjadi selesai, dan kamu akan menerima notifikasi. Koordinasi serah terima barang dilakukan langsung antara kedua pihak.",
    },
    {
      q: "Apakah data saya aman?",
      a: "Nomor HP dan detail kontak hanya terlihat oleh pemilik laporan saat ada klaim masuk, tidak ditampilkan secara publik.",
    },
  ];

  return (
    <main className="p-6 max-w-2xl mx-auto w-full">
      <h1 className="font-display text-2xl font-semibold mb-2" style={{ color: "var(--ink)" }}>Tentang temu.in</h1>
      <p className="text-sm mb-8" style={{ color: "var(--ink-soft)" }}>
        Titik temu untuk barang hilang dan penemunya di lingkungan kampus.
      </p>

      <div className="space-y-4">
        {faqs.map((item, i) => (
          <div key={i} className="border rounded-lg p-4" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
            <p className="font-medium mb-1" style={{ color: "var(--ink)" }}>{item.q}</p>
            <p className="text-sm" style={{ color: "var(--ink-soft)" }}>{item.a}</p>
          </div>
        ))}
      </div>
    </main>
  );
}