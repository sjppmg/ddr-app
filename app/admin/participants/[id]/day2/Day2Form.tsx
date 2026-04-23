"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type Props = {
  participantId: string;
  existing?: Record<string, unknown> | null;
};

export default function Day2Form({ participantId, existing }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    body_type: (existing?.body_type as string) ?? "",
    color_tone: (existing?.color_tone as string) ?? "",
    contrast_level: (existing?.contrast_level as string) ?? "",
    face_keywords: ((existing?.face_impression_keywords as string[]) ?? []).join(", "),
    gait_notes: (existing?.gait_notes as string) ?? "",
    shoulder_neck_notes: (existing?.shoulder_neck_notes as string) ?? "",
    free_notes: (existing?.free_notes as string) ?? "",
  });

  const set = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/day2", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          participantId,
          body_type: form.body_type,
          color_tone: form.color_tone,
          contrast_level: form.contrast_level,
          face_impression_keywords: form.face_keywords.split(",").map((s) => s.trim()).filter(Boolean),
          gait_notes: form.gait_notes,
          shoulder_neck_notes: form.shoulder_neck_notes,
          free_notes: form.free_notes,
        }),
      });
      if (!res.ok) throw new Error("저장 실패");
      toast.success("Day2 데이터 저장 완료");
      router.refresh();
    } catch {
      toast.error("오류가 발생했습니다");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Field label="체형 유형">
        <input value={form.body_type} onChange={(e) => set("body_type", e.target.value)} placeholder="예: 직선형, 곡선형, 내추럴형..." className={inputClass} />
      </Field>
      <Field label="컬러 방향 (퍼스널컬러)">
        <input value={form.color_tone} onChange={(e) => set("color_tone", e.target.value)} placeholder="예: 봄웜, 여름쿨, 가을웜, 겨울쿨" className={inputClass} />
      </Field>
      <Field label="명도/채도 대비">
        <input value={form.contrast_level} onChange={(e) => set("contrast_level", e.target.value)} placeholder="예: 고대비, 중간대비, 저대비" className={inputClass} />
      </Field>
      <Field label="얼굴 인상 키워드 (쉼표로 구분)">
        <input value={form.face_keywords} onChange={(e) => set("face_keywords", e.target.value)} placeholder="예: 지적, 차가움, 강함, 친근" className={inputClass} />
      </Field>
      <Field label="걸음걸이 / 목 / 어깨 메모">
        <textarea value={form.gait_notes} onChange={(e) => set("gait_notes", e.target.value)} rows={3} placeholder="현장 관찰 내용을 자유롭게 기록하세요" className={`${inputClass} resize-none`} />
      </Field>
      <Field label="그룹 피드백 메모">
        <textarea value={form.free_notes} onChange={(e) => set("free_notes", e.target.value)} rows={4} placeholder="첫인상 투표 결과 및 그룹 피드백 요약" className={`${inputClass} resize-none`} />
      </Field>

      <button type="submit" disabled={loading} className="w-full py-4 bg-[#1F2430] text-[#F7F5F0] rounded-full text-sm font-semibold hover:bg-[#1F2430]/80 transition-all disabled:opacity-50">
        {loading ? "저장 중..." : "Day2 데이터 저장"}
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
