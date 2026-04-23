"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type Props = {
  participantId: string;
  existing?: Record<string, unknown> | null;
};

const s = (val: unknown) => (typeof val === "string" ? val : "");

export default function Day3Form({ participantId, existing }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    identity_statement: s(existing?.identity_statement),
    style_direction: s(existing?.style_direction),
    recommended_hair: s(existing?.recommended_hair),
    recommended_makeup: s(existing?.recommended_makeup),
    recommended_silhouette: s(existing?.recommended_silhouette),
    avoid_rules: s(existing?.avoid_rules),
    shopping_rules: s(existing?.shopping_rules),
    community_goal: s(existing?.community_goal),
  });

  const set = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/day3", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ participantId, ...form }),
      });
      if (!res.ok) throw new Error("저장 실패");
      toast.success("Day3 솔루션 저장 완료");
      router.refresh();
    } catch {
      toast.error("오류가 발생했습니다");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Field label="한 줄 정의 (Identity Statement)">
        <input value={form.identity_statement} onChange={(e) => set("identity_statement", e.target.value)} placeholder="예: 지적인 분위기에 따뜻함을 더한 여성" className={inputClass} />
      </Field>
      <Field label="이미지 방향성">
        <textarea value={form.style_direction} onChange={(e) => set("style_direction", e.target.value)} rows={3} placeholder="전반적인 스타일 방향을 서술해주세요" className={`${inputClass} resize-none`} />
      </Field>
      <Field label="추천 헤어">
        <input value={form.recommended_hair} onChange={(e) => set("recommended_hair", e.target.value)} placeholder="예: 레이어드 중단발, 따뜻한 브라운 계열" className={inputClass} />
      </Field>
      <Field label="추천 메이크업">
        <input value={form.recommended_makeup} onChange={(e) => set("recommended_makeup", e.target.value)} placeholder="예: 코럴 립, 브라운 쉐딩, 자연스러운 피부 표현" className={inputClass} />
      </Field>
      <Field label="추천 실루엣">
        <input value={form.recommended_silhouette} onChange={(e) => set("recommended_silhouette", e.target.value)} placeholder="예: A라인, 허리 강조, 소프트한 오버핏" className={inputClass} />
      </Field>
      <Field label="피해야 할 실수">
        <textarea value={form.avoid_rules} onChange={(e) => set("avoid_rules", e.target.value)} rows={3} placeholder="예: 과도한 볼드 패턴, 지나친 미니멀 무채색..." className={`${inputClass} resize-none`} />
      </Field>
      <Field label="나만의 쇼핑 기준">
        <textarea value={form.shopping_rules} onChange={(e) => set("shopping_rules", e.target.value)} rows={4} placeholder="예: 1. 색상이 내 컬러 팔레트 안에 있는가?..." className={`${inputClass} resize-none`} />
      </Field>
      <Field label="커뮤니티 목표">
        <input value={form.community_goal} onChange={(e) => set("community_goal", e.target.value)} placeholder="예: 1달 안에 새 헤어 도전하기" className={inputClass} />
      </Field>

      <button type="submit" disabled={loading} className="w-full py-4 bg-[#C98C97] text-[#F7F5F0] rounded-full text-sm font-semibold hover:bg-[#D8A7B1] transition-all disabled:opacity-50">
        {loading ? "저장 중..." : "솔루션 저장 및 리포트 발행"}
      </button>
    </form>
  );
}

const inputClass = "w-full px-4 py-3 rounded-xl border border-[#1F2430]/20 bg-white text-[#1F2430] focus:outline-none focus:ring-2 focus:ring-[#C98C97]/40";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-[#1F2430]">{label}</label>
      {children}
    </div>
  );
}
