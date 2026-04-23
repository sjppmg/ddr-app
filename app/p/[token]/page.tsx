import { notFound } from "next/navigation";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/server";

export default async function ParticipantHub({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const supabase = createAdminClient();

  const { data: participant, error } = await supabase
    .from("participants")
    .select("*, applicants(name)")
    .eq("token", token)
    .single();

  if (error || !participant) notFound();

  const day1Done = !!participant.day1_completed_at;
  const day2Done = !!participant.day2_completed_at;
  const day3Done = !!participant.day3_completed_at;

  const steps = [
    { label: "Day 1 심리 진단", done: day1Done, href: `${day1Done ? `/p/${token}/result/day1` : `/p/${token}/day1`}`, cta: day1Done ? "결과 보기" : "진단 시작하기" },
    { label: "Day 2 오프라인 세션", done: day2Done, href: null, cta: "일정 확인 중" },
    { label: "Day 3 최종 리포트", done: day3Done, href: day3Done ? `/p/${token}/result/final` : null, cta: day3Done ? "리포트 보기" : "준비 중" },
  ];

  const progress = [day1Done, day2Done, day3Done].filter(Boolean).length;

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      <div className="max-w-xl mx-auto px-6 py-16">
        {/* Header */}
        <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-4">Welcome</p>
        <h1 className="text-3xl font-bold mb-2">
          안녕하세요,<br />
          <span className="text-[#C98C97]">{participant.display_name}</span>님 👋
        </h1>
        <p className="text-sm text-[#1F2430]/50 mb-8">
          DDR 프로그램에 선발되셨어요. 아래 단계를 순서대로 진행해주세요.
        </p>

        {/* Progress */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-[#1F2430]/40">진행률</span>
            <span className="text-xs font-medium text-[#C98C97]">{progress} / 3 완료</span>
          </div>
          <div className="w-full h-1.5 bg-[#1F2430]/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C98C97] rounded-full transition-all"
              style={{ width: `${(progress / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-4 mb-12">
          {steps.map((step, i) => (
            <div
              key={step.label}
              className={`rounded-2xl p-5 border ${step.done ? "bg-[#D8A7B1]/10 border-[#D8A7B1]/30" : "bg-white border-[#1F2430]/10"}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className={`text-xs font-bold tracking-widest uppercase mb-1 ${step.done ? "text-[#C98C97]" : "text-[#1F2430]/30"}`}>
                    Day {i + 1} {step.done && "✓"}
                  </p>
                  <p className="font-semibold text-[#1F2430]">{step.label}</p>
                </div>
                {step.href ? (
                  <Link
                    href={step.href}
                    className="shrink-0 ml-4 px-4 py-2 text-xs font-semibold rounded-full bg-[#1F2430] text-[#F7F5F0] hover:bg-[#1F2430]/80 transition-all"
                  >
                    {step.cta}
                  </Link>
                ) : (
                  <span className="shrink-0 ml-4 px-4 py-2 text-xs font-semibold rounded-full bg-[#1F2430]/10 text-[#1F2430]/40">
                    {step.cta}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Info */}
        <div className="rounded-2xl bg-[#1F2430]/5 p-5 text-sm text-[#1F2430]/60 leading-relaxed">
          <p className="font-semibold text-[#1F2430] mb-1">코호트: {participant.cohort_label}</p>
          <p>궁금한 점은 인스타그램 DM으로 문의해주세요.</p>
        </div>
      </div>
    </main>
  );
}
