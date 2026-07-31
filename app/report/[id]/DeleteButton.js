"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import ConfirmModal from "@/app/components/ConfirmModal";

export default function DeleteButton({ reportId }) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  async function handleDelete() {
    setLoading(true);
    await supabase.from("reports").delete().eq("id", reportId);
    setLoading(false);
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        disabled={loading}
        className="text-sm underline disabled:opacity-50"
        style={{ color: "var(--clay)" }}
      >
        {loading ? "Menghapus..." : "Hapus laporan"}
      </button>
      <ConfirmModal
        open={open}
        title="Hapus laporan ini?"
        message="Laporan yang sudah dihapus tidak bisa dikembalikan."
        confirmLabel="Hapus"
        danger
        onConfirm={handleDelete}
        onCancel={() => setOpen(false)}
      />
    </>
  );
}