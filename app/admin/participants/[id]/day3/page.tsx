import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Day3Form from "./Day3Form";
import { createAdminClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function Day3Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const cookieStore = await cookies();
  const isAuth = cookieStore.get("admin_auth")?.value === "1";
  if (!isAuth) redirect("/admin/login");

  const { id } = await params;
  const supabase = createAdminClient();

  const { data: participant } = await supabase
    .from("participants")
    .select("id, display_name")
    .eq("id", id)
    .single();

  const { data: existing } = await supabase
    .from("day3_solutions")
    .select("*")
    .eq("participant_id", id)
    .single();

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin/participants" className="text-sm text-[#1F2430]/40 hover:text-[#1F2430]">← 참여자 목록</Link>
        </div>
        <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-2">Day 3 솔루션</p>
        <h1 className="text-2xl font-bold mb-6">{participant?.display_name}님 통합 솔루션</h1>
        <Day3Form participantId={id} existing={existing} />
      </div>
    </main>
  );
}
