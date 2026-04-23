"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function SelectApplicantButton({
  applicantId,
  applicantName,
}: {
  applicantId: string;
  applicantName: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSelect = async () => {
    if (!confirm(`${applicantName}님을 참여자로 선발하시겠어요?`)) return;
    setLoading(true);
    try {
      const res = await fetch("/api/admin/select", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicantId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success(`${applicantName}님 선발 완료! 링크: ${data.participantLink}`);
      router.refresh();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "오류 발생");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleSelect}
      disabled={loading}
      className="px-4 py-2 bg-[#1F2430] text-[#F7F5F0] rounded-full text-xs font-semibold hover:bg-[#1F2430]/80 transition-all disabled:opacity-50"
    >
      {loading ? "처리 중..." : "선발하기"}
    </button>
  );
}
