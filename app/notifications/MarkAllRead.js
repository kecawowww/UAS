"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function MarkAllRead() {
  const router = useRouter();
  const supabase = createClient();

  async function handleClick() {
    const { data: { user } } = await supabase.auth.getUser();

    await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", user.id)
      .eq("is_read", false);

    router.refresh();
  }

  return (
    <button onClick={handleClick} className="text-sm underline text-gray-500">
      Tandai semua dibaca
    </button>
  );
}
