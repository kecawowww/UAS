import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import EditForm from "./EditForm";

export default async function EditReportPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: report } = await supabase.from("reports").select("*").eq("id", id).single();
  if (!report) notFound();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.id !== report.user_id) {
    redirect(`/report/${id}`);
  }

  return (
    <main className="p-6 max-w-lg mx-auto w-full">
      <h1 className="font-display text-2xl font-semibold mb-4" style={{ color: "var(--ink)" }}>Edit Laporan</h1>
      <EditForm report={report} />
    </main>
  );
}