import { notFound } from "next/navigation";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/server";

export default async function FinalReportPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const supabase = createAdminClient();

  const { data: participant } = await supabase
    .from("participants")
    .select("id, display_name, day3_completed_at")
    .eq("token", token)
    .single();

  if (!participant || !participant.day3_completed_at) notFound();

  const [{ data: report }, { data: solution }, { data: scores }] = await Promise.all([
    supabase.from("reports").select("*").eq("participant_id", participant.id).single(),
    supabase.from("day3_solutions").select("*").eq("participant_id", participant.id).single(),
    supabase.from("day1_scores").select("*").eq("participant_id", participant.id).single(),
  ]);

  if (!report || report.report_status !== "published" || !solution) notFound();

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      <div className="max-w-xl mx-auto px-6 py-16">
        {/* Header */}
        <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-4">Final Report</p>
        <h1 className="text-3xl font-bold mb-2">
          {participant.display_name}님의<br />
          <span className="text-[#C98C97]">나만의 기준</span>
        </h1>
        <p className="text-sm text-[#1F2430]/50 mb-10">
          Don&apos;t change you. Just reveal the essence of you.
        </p>

        {/* Identity Statement */}
        {solution.identity_statement && (
          <div className="rounded-2xl bg-[#1F2430] text-[#F7F5F0] p-6 mb-6">
            <p className="text-xs tracking-widest uppercase text-[#C9A96E] mb-3">나는 누구인가</p>
            <p className="text-lg font-bold leading-relaxed">&ldquo;{solution.identity_statement}&rdquo;</p>
          </div>
        )}

        {/* Inner Analysis */}
        {scores?.summary_text && (
          <Section title="내면 분석" accent="text-[#C98C97]">
            <p className="text-sm text-[#1F2430]/70 leading-relaxed">{scores.summary_text}</p>
          </Section>
        )}

        {/* Style Direction */}
        {solution.style_direction && (
          <Section title="이미지 방향성" accent="text-[#C9A96E]">
            <p className="text-sm text-[#1F2430]/70 leading-relaxed">{solution.style_direction}</p>
          </Section>
        )}

        {/* Recommendations */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          {[
            { label: "추천 헤어", value: solution.recommended_hair },
            { label: "추천 메이크업", value: solution.recommended_makeup },
            { label: "추천 실루엣", value: solution.recommended_silhouette },
          ]
            .filter((i) => i.value)
            .map((item) => (
              <div key={item.label} className="rounded-xl bg-white border border-[#1F2430]/10 p-4">
                <p className="text-xs font-bold text-[#C98C97] mb-1">{item.label}</p>
                <p className="text-sm text-[#1F2430]/70">{item.value}</p>
              </div>
            ))}
        </div>

        {/* Shopping Rules */}
        {solution.shopping_rules && (
          <Section title="나만의 쇼핑 기준" accent="text-[#C9A96E]">
            <p className="text-sm text-[#1F2430]/70 leading-relaxed whitespace-pre-wrap">{solution.shopping_rules}</p>
          </Section>
        )}

        {/* Avoid Rules */}
        {solution.avoid_rules && (
          <Section title="피해야 할 실수" accent="text-red-400">
            <p className="text-sm text-[#1F2430]/70 leading-relaxed whitespace-pre-wrap">{solution.avoid_rules}</p>
          </Section>
        )}

        {/* Before/After */}
        {(solution.before_image_url || solution.after_image_url) && (
          <div className="mb-6">
            <p className="text-xs font-bold tracking-widest uppercase text-[#1F2430]/40 mb-3">Before / After</p>
            <div className="grid grid-cols-2 gap-3">
              {solution.before_image_url && (
                <div className="rounded-xl overflow-hidden aspect-[3/4] bg-[#1F2430]/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={solution.before_image_url} alt="Before" className="w-full h-full object-cover" />
                </div>
              )}
              {solution.after_image_url && (
                <div className="rounded-xl overflow-hidden aspect-[3/4] bg-[#1F2430]/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={solution.after_image_url} alt="After" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>
        )}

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

function Section({
  title,
  accent,
  children,
}: {
  title: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-white border border-[#1F2430]/10 p-5 mb-4">
      <p className={`text-xs font-bold tracking-widest uppercase mb-2 ${accent}`}>{title}</p>
      {children}
    </div>
  );
}
