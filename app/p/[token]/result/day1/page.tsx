import { notFound } from "next/navigation";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/server";
import { DOMAIN_LABELS } from "@/lib/day1-questions";

export default async function Day1ResultPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const supabase = createAdminClient();

  const { data: participant } = await supabase
    .from("participants")
    .select("id, display_name, day1_completed_at")
    .eq("token", token)
    .single();

  if (!participant || !participant.day1_completed_at) notFound();

  const { data: scores } = await supabase
    .from("day1_scores")
    .select("*")
    .eq("participant_id", participant.id)
    .single();

  if (!scores) notFound();

  const scoreFields = [
    { key: "self_image_distortion_score", domain: "self_image" },
    { key: "external_validation_score", domain: "external_validation" },
    { key: "avoidance_score", domain: "avoidance" },
    { key: "self_discrepancy_score", domain: "self_discrepancy" },
    { key: "consumption_motive_score", domain: "consumption" },
  ] as const;

  type DomainKey = "self_image" | "external_validation" | "avoidance" | "self_discrepancy" | "consumption";

  const bars = scoreFields.map((f) => ({
    label: DOMAIN_LABELS[f.domain as DomainKey],
    value: scores[f.key] as number,
  }));

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      <div className="max-w-xl mx-auto px-6 py-16">
        <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-4">Day 1 결과</p>
        <h1 className="text-2xl font-bold mb-2">
          {participant.display_name}님의<br />심리 진단 결과예요
        </h1>
        <p className="text-sm text-[#1F2430]/50 mb-10 leading-relaxed">
          이 결과는 Day 3에서 외형 분석과 통합되어<br />나만의 기준을 만드는 데 사용됩니다.
        </p>

        {/* Score bars */}
        <div className="flex flex-col gap-5 mb-10">
          {bars.map((bar) => (
            <div key={bar.label}>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-sm font-medium text-[#1F2430]">{bar.label}</span>
                <span className="text-sm font-bold text-[#C98C97]">{bar.value}%</span>
              </div>
              <div className="w-full h-2.5 bg-[#1F2430]/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D8A7B1] to-[#C98C97] rounded-full transition-all"
                  style={{ width: `${bar.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        {scores.summary_text && (
          <div className="rounded-2xl bg-[#1F2430] text-[#F7F5F0] p-6 mb-8">
            <p className="text-xs tracking-widest uppercase text-[#C9A96E] mb-3">진단 요약</p>
            <p className="text-sm leading-relaxed">{scores.summary_text}</p>
          </div>
        )}

        <div className="rounded-2xl bg-[#D8A7B1]/10 border border-[#D8A7B1]/30 p-5 text-sm text-[#1F2430]/60 leading-relaxed mb-8">
          <p className="font-semibold text-[#1F2430] mb-1">다음 단계는?</p>
          <p>Day 2 오프라인 세션 일정이 확정되면 연락드릴게요. 일정과 준비물을 확인해주세요.</p>
        </div>

        <Link
          href={`/p/${token}`}
          className="inline-block w-full text-center py-4 border border-[#1F2430]/20 text-[#1F2430] rounded-full text-sm font-semibold hover:bg-[#1F2430]/5 transition-all"
        >
          ← 내 허브로 돌아가기
        </Link>
      </div>
    </main>
  );
}
