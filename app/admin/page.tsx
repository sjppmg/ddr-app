import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isAuth = cookieStore.get("admin_auth")?.value === "1";
  if (!isAuth) redirect("/admin/login");

  const supabase = createAdminClient();

  const [{ count: applicantCount }, { count: participantCount }] = await Promise.all([
    supabase.from("applicants").select("*", { count: "exact", head: true }),
    supabase.from("participants").select("*", { count: "exact", head: true }),
  ]);

  const { data: recentApplicants } = await supabase
    .from("applicants")
    .select("id, name, status, created_at")
    .order("created_at", { ascending: false })
    .limit(5) as { data: { id: string; name: string; status: string; created_at: string }[] | null };

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-1">Admin</p>
            <h1 className="text-2xl font-bold">DDR 운영 대시보드</h1>
          </div>
          <form action="/api/admin/logout" method="POST">
            <button className="text-xs text-[#1F2430]/40 hover:text-[#1F2430]">로그아웃</button>
          </form>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          <StatCard label="총 지원자" value={applicantCount ?? 0} />
          <StatCard label="선발된 참여자" value={participantCount ?? 0} />
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 gap-3 mb-10">
          {[
            { href: "/admin/applicants", label: "지원자 관리", desc: "지원서 검토 및 선발" },
            { href: "/admin/participants", label: "참여자 관리", desc: "Day1·2·3 현황 및 솔루션 입력" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-between p-5 bg-white rounded-2xl border border-[#1F2430]/10 hover:border-[#C98C97]/40 transition-all"
            >
              <div>
                <p className="font-semibold text-[#1F2430]">{link.label}</p>
                <p className="text-xs text-[#1F2430]/40">{link.desc}</p>
              </div>
              <span className="text-[#C98C97]">→</span>
            </Link>
          ))}
        </div>

        {/* Recent */}
        {recentApplicants && recentApplicants.length > 0 && (
          <div>
            <p className="text-xs tracking-widest uppercase text-[#1F2430]/40 mb-4">최근 지원자</p>
            <div className="flex flex-col gap-2">
              {recentApplicants.map((a) => (
                <div key={a.id} className="flex items-center justify-between p-4 bg-white rounded-xl border border-[#1F2430]/10">
                  <span className="font-medium text-sm">{a.name}</span>
                  <StatusBadge status={a.status} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white rounded-2xl border border-[#1F2430]/10 p-6">
      <p className="text-3xl font-bold text-[#1F2430] mb-1">{value}</p>
      <p className="text-xs text-[#1F2430]/40">{label}</p>
    </div>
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
    selected: "선발",
    rejected: "미선발",
  };
  return (
    <span className={`text-xs px-2 py-1 rounded-full font-medium ${map[status] ?? "bg-gray-100 text-gray-600"}`}>
      {labels[status] ?? status}
    </span>
  );
}
