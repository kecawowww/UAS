import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import Logo from "./Logo";
import NavMenu from "./NavMenu";

export default async function Navbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let profile = null;
  let unreadCount = 0;

  if (user) {
    const { data } = await supabase
      .from("profiles")
      .select("full_name, avatar_url")
      .eq("id", user.id)
      .single();
    profile = data;

    const { count } = await supabase
      .from("notifications")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_read", false);
    unreadCount = count || 0;
  }

  return (
    <nav
      className="relative border-b px-6 py-4 flex items-center justify-between sticky top-0 z-50"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <Link href="/">
        <Logo />
      </Link>
      <NavMenu
        isLoggedIn={!!user}
        userId={user?.id || null}
        fullName={profile?.full_name || null}
        avatarUrl={profile?.avatar_url || null}
        unreadCount={unreadCount}
      />
    </nav>
  );
}