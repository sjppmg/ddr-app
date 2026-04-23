"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const router = useRouter();
  const [passcode, setPasscode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (!res.ok) throw new Error("비밀번호가 틀렸어요");
      router.push("/admin");
      router.refresh();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "오류 발생");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F5F0] flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-4 text-center">Admin</p>
        <h1 className="text-2xl font-bold text-center text-[#1F2430] mb-8">운영자 로그인</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="관리자 비밀번호"
            className="w-full px-4 py-3 rounded-xl border border-[#1F2430]/20 bg-white text-[#1F2430] focus:outline-none focus:ring-2 focus:ring-[#C98C97]/40"
          />
          <button
            type="submit"
            disabled={loading || !passcode}
            className="w-full py-4 bg-[#1F2430] text-[#F7F5F0] rounded-full text-sm font-semibold hover:bg-[#1F2430]/80 transition-all disabled:opacity-50"
          >
            {loading ? "확인 중..." : "입장하기"}
          </button>
        </form>
      </div>
    </main>
  );
}
