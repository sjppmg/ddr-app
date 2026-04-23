"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { DAY1_QUESTIONS } from "@/lib/day1-questions";
import { toast } from "sonner";

const LIKERT = [
  { value: 1, label: "전혀 아니다" },
  { value: 2, label: "아니다" },
  { value: 3, label: "보통" },
  { value: 4, label: "그렇다" },
  { value: 5, label: "매우 그렇다" },
];

const QUESTIONS_PER_PAGE = 6;

export default function Day1Page() {
  const { token } = useParams<{ token: string }>();
  const router = useRouter();

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [page, setPage] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalPages = Math.ceil(DAY1_QUESTIONS.length / QUESTIONS_PER_PAGE);
  const pageQuestions = DAY1_QUESTIONS.slice(
    page * QUESTIONS_PER_PAGE,
    (page + 1) * QUESTIONS_PER_PAGE
  );
  const progress = Math.round((Object.keys(answers).length / DAY1_QUESTIONS.length) * 100);

  useEffect(() => {
    const saved = localStorage.getItem(`day1_${token}`);
    if (saved) setAnswers(JSON.parse(saved));
  }, [token]);

  const setAnswer = (code: string, value: number) => {
    const next = { ...answers, [code]: value };
    setAnswers(next);
    localStorage.setItem(`day1_${token}`, JSON.stringify(next));
  };

  const pageAnswered = pageQuestions.every((q) => answers[q.code]);

  const handleNext = () => {
    if (!pageAnswered) {
      toast.warning("이 페이지의 모든 문항에 응답해주세요");
      return;
    }
    if (page < totalPages - 1) {
      setPage(page + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrev = () => {
    if (page > 0) {
      setPage(page - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = async () => {
    const unanswered = DAY1_QUESTIONS.filter((q) => !answers[q.code]);
    if (unanswered.length > 0) {
      toast.warning(`${unanswered.length}개 문항이 남았어요`);
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/day1`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, answers }),
      });
      if (!res.ok) throw new Error("제출 실패");
      localStorage.removeItem(`day1_${token}`);
      router.push(`/p/${token}/result/day1`);
    } catch {
      toast.error("오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLastPage = page === totalPages - 1;

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      <div className="max-w-xl mx-auto px-6 py-16">
        {/* Header */}
        <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-2">Day 1 진단</p>
        <h1 className="text-2xl font-bold mb-2">
          먼저, 당신이 왜<br />반복해서 실패했는지<br />살펴볼게요.
        </h1>
        <p className="text-sm text-[#1F2430]/50 mb-8">
          정답은 없어요. 솔직하게 답할수록 더 정확한 기준을 만들 수 있어요.
        </p>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-[#1F2430]/40">
              {page + 1} / {totalPages} 페이지
            </span>
            <span className="text-xs font-medium text-[#C98C97]">{progress}% 완료</span>
          </div>
          <div className="w-full h-1.5 bg-[#1F2430]/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C98C97] rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Questions */}
        <div className="flex flex-col gap-8">
          {pageQuestions.map((q, i) => (
            <div key={q.code}>
              <p className="text-sm font-medium text-[#1F2430] mb-4 leading-relaxed">
                <span className="text-[#C98C97] mr-2">
                  {page * QUESTIONS_PER_PAGE + i + 1}.
                </span>
                {q.text}
              </p>
              <div className="grid grid-cols-5 gap-2">
                {LIKERT.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setAnswer(q.code, opt.value)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all text-center ${
                      answers[q.code] === opt.value
                        ? "bg-[#C98C97] border-[#C98C97] text-white"
                        : "bg-white border-[#1F2430]/10 text-[#1F2430]/60 hover:border-[#C98C97]/50"
                    }`}
                  >
                    <span className="text-lg font-bold leading-none">{opt.value}</span>
                    <span className="text-[10px] leading-tight">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mt-12">
          {page > 0 && (
            <button
              onClick={handlePrev}
              className="flex-1 py-4 border border-[#1F2430]/20 text-[#1F2430] rounded-full text-sm font-semibold hover:bg-[#1F2430]/5 transition-all"
            >
              ← 이전
            </button>
          )}
          {isLastPage ? (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !pageAnswered}
              className="flex-1 py-4 bg-[#1F2430] text-[#F7F5F0] rounded-full text-sm font-semibold hover:bg-[#1F2430]/80 transition-all disabled:opacity-50"
            >
              {isSubmitting ? "제출 중..." : "진단 완료하기 →"}
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex-1 py-4 bg-[#1F2430] text-[#F7F5F0] rounded-full text-sm font-semibold hover:bg-[#1F2430]/80 transition-all"
            >
              다음 →
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
