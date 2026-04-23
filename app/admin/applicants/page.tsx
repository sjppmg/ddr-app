import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/server";
import SelectApplicantButton from "./SelectApplicantButton";

type Applicant = {
  id: string;
  name: string;
  age: number;
  contact: string;
  instagram_handle: string | null;
  job_title: string;
  motivation_text: string;
  problem_text: string;
  status: string;
  created_at: string;
};

export default async function ApplicantsPage() {
  const cookieStore = await cookies();
  const isAuth = cookieStore.get("admin_auth")?.value === "1";
  if (!isAuth) redirect("/admin/login");

  const supabase = createAdminClient();
  const { data: applicants } = await supabase
    .from("applicants")
    .select("*")
    .order("created_at", { ascending: false }) as { data: Applicant[] | null };

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin" className="text-sm text-[#1F2430]/40 hover:text-[#1F2430]">← 대시보드</Link>
          <div>
            <p className="text-xs tracking-widest uppercase text-[#C98C97]">Admin</p>
            <h1 className="text-2xl font-bold">지원자 관리</h1>
          </div>
        </div>

        <p className="text-sm text-[#1F2430]/50 mb-6">
          총 {applicants?.length ?? 0}명 지원 · 선발 버튼으로 참여자를 등록합니다
        </p>

        <div className="flex flex-col gap-4">
          {applicants?.map((a) => (
            <div key={a.id} className="bg-white rounded-2xl border border-[#1F2430]/10 p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-[#1F2430]">{a.name}</p>
                  <p className="text-xs text-[#1F2430]/40">{a.age}세 · {a.job_title}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
              <div className="text-sm text-[#1F2430]/60 mb-1">
                <span className="font-medium text-[#1F2430]">지원 동기: </span>
                {a.motivation_text}
              </div>
              <div className="text-sm text-[#1F2430]/60 mb-4">
                <span className="font-medium text-[#1F2430]">고민: </span>
                {a.problem_text}
              </div>
              <div className="flex items-center gap-2 text-xs text-[#1F2430]/30 mb-4">
                <span>{a.contact}</span>
                {a.instagram_handle && <span>· {a.instagram_handle}</span>}
                <span>· {new Date(a.created_at).toLocaleDateString("ko-KR")}</span>
              </div>
              {a.status === "submitted" || a.status === "reviewing" ? (
                <SelectApplicantButton applicantId={a.id} applicantName={a.name} />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    submitted: "bg-blue-100 text-blue-700",
    reviewing: "bg-yellow-100 text-yellow-700",
    selected: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
  };
  const labels: Record<string, string> = {
    submitted: "접수",
    reviewing: "검토 중",
    selected: "선발됨",
    rejected: "미선발",
  };
  return (
    <span className={`text-xs px-2 py-1 rounded-full font-medium shrink-0 ${map[status] ?? "bg-gray-100 text-gray-600"}`}>
      {labels[status] ?? status}
    </span>
  );
}
