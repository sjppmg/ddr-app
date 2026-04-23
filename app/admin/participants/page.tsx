import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/server";
import CopyLinkButton from "./CopyLinkButton";

type Participant = {
  id: string;
  display_name: string;
  token: string;
  cohort_label: string;
  day1_completed_at: string | null;
  day2_completed_at: string | null;
  day3_completed_at: string | null;
  day1_scores: { summary_text?: string } | null;
  day2_assessments: { id?: string } | null;
  day3_solutions: { id?: string } | null;
};

export default async function ParticipantsPage() {
  const cookieStore = await cookies();
  const isAuth = cookieStore.get("admin_auth")?.value === "1";
  if (!isAuth) redirect("/admin/login");

  const supabase = createAdminClient();
  const { data: participants } = await supabase
    .from("participants")
    .select("*, day1_scores(summary_text), day2_assessments(id), day3_solutions(id)")
    .order("selected_at", { ascending: false }) as { data: Participant[] | null };

  const baseUrl = process.env.APP_BASE_URL ?? "http://localhost:3000";

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin" className="text-sm text-[#1F2430]/40 hover:text-[#1F2430]">← 대시보드</Link>
          <div>
            <p className="text-xs tracking-widest uppercase text-[#C98C97]">Admin</p>
            <h1 className="text-2xl font-bold">참여자 관리</h1>
          </div>
        </div>

        <p className="text-sm text-[#1F2430]/50 mb-6">
          총 {participants?.length ?? 0}명 참여 중
        </p>

        <div className="flex flex-col gap-4">
          {participants?.map((p) => {
            const day1Done = !!p.day1_completed_at;
            const day2Done = !!p.day2_assessments?.id;
            const day3Done = !!p.day3_solutions?.id;
            const participantLink = `${baseUrl}/p/${p.token}`;

            return (
              <div key={p.id} className="bg-white rounded-2xl border border-[#1F2430]/10 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-[#1F2430]">{p.display_name}</p>
                    <p className="text-xs text-[#1F2430]/40">{p.cohort_label}</p>
                  </div>
                  <div className="flex gap-1">
                    <Dot done={day1Done} label="D1" />
                    <Dot done={day2Done} label="D2" />
                    <Dot done={day3Done} label="D3" />
                  </div>
                </div>

                {day1Done && p.day1_scores?.summary_text && (
                  <p className="text-xs text-[#1F2430]/50 mb-3 leading-relaxed">
                    {p.day1_scores.summary_text}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mt-2">
                  <CopyLinkButton link={participantLink} />

                  {/* Day2 input */}
                  <Link
                    href={`/admin/participants/${p.id}/day2`}
                    className="px-3 py-1.5 text-xs rounded-full border border-[#1F2430]/20 text-[#1F2430] hover:bg-[#1F2430]/5 transition-all"
                  >
                    Day2 입력
                  </Link>

                  {/* Day3 input */}
                  <Link
                    href={`/admin/participants/${p.id}/day3`}
                    className="px-3 py-1.5 text-xs rounded-full border border-[#1F2430]/20 text-[#1F2430] hover:bg-[#1F2430]/5 transition-all"
                  >
                    Day3 솔루션
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

function Dot({ done, label }: { done: boolean; label: string }) {
  return (
    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${done ? "bg-green-100 text-green-700" : "bg-[#1F2430]/10 text-[#1F2430]/30"}`}>
      {label}
    </span>
  );
}

