import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Day2Form from "./Day2Form";
import { createAdminClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function Day2Page({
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
    .select("id, display_name, day1_scores(summary_text, self_image_distortion_score, external_validation_score, avoidance_score, self_discrepancy_score, consumption_motive_score)")
    .eq("id", id)
    .single();

  const { data: existing } = await supabase
    .from("day2_assessments")
    .select("*")
    .eq("participant_id", id)
    .single();

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin/participants" className="text-sm text-[#1F2430]/40 hover:text-[#1F2430]">← 참여자 목록</Link>
        </div>
        <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-2">Day 2 입력</p>
        <h1 className="text-2xl font-bold mb-6">{participant?.display_name}님 외형 진단</h1>

        {participant?.day1_scores && (
          <div className="bg-[#1F2430] text-[#F7F5F0] rounded-2xl p-5 mb-6">
            <p className="text-xs text-[#C9A96E] mb-2 font-bold uppercase tracking-widest">Day1 요약</p>
            <p className="text-sm leading-relaxed opacity-80">
              {(participant.day1_scores as { summary_text?: string }).summary_text}
            </p>
          </div>
        )}

        <Day2Form participantId={id} existing={existing} />
      </div>
    </main>
  );
}
