"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Link from "next/link";

const schema = z.object({
  name: z.string().min(2, "이름을 입력해주세요"),
  age: z.number({ error: "나이를 입력해주세요" }).min(18, "18세 이상만 신청 가능합니다").max(60, "나이를 확인해주세요"),
  contact: z.string().min(10, "연락처를 입력해주세요"),
  instagram_handle: z.string().optional(),
  job_title: z.string().min(1, "직업을 입력해주세요"),
  motivation_text: z.string().min(30, "최소 30자 이상 작성해주세요"),
  problem_text: z.string().min(30, "최소 30자 이상 작성해주세요"),
  consent_privacy: z.literal(true, { error: "개인정보 처리에 동의해주세요" }),
});

type FormData = z.infer<typeof schema>;

export default function ApplyPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "제출에 실패했습니다");
      }
      router.push("/success");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "오류가 발생했습니다");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-[#1F2430]/10">
        <Link href="/" className="text-sm font-semibold tracking-widest uppercase">DDR</Link>
      </nav>

      <div className="max-w-xl mx-auto px-6 py-16">
        <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-4">Apply</p>
        <h1 className="text-3xl font-bold leading-snug mb-3 text-[#1F2430]">
          나만의 기준,<br />지금 시작해요
        </h1>
        <p className="text-sm text-[#1F2430]/50 mb-10 leading-relaxed">
          선착순이 아닌 <strong className="text-[#1F2430]">사연 기반 선발</strong>입니다.<br />
          솔직하게 작성할수록 선발 확률이 높아져요.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          {/* Name */}
          <Field label="이름" error={errors.name?.message}>
            <input
              {...register("name")}
              placeholder="홍길동"
              className="w-full px-4 py-3 rounded-xl border border-[#1F2430]/20 bg-white text-[#1F2430] placeholder:text-[#1F2430]/30 focus:outline-none focus:ring-2 focus:ring-[#C98C97]/40"
            />
          </Field>

          {/* Age */}
          <Field label="나이" error={errors.age?.message}>
            <input
              {...register("age", { valueAsNumber: true })}
              type="number"
              placeholder="29"
              className="w-full px-4 py-3 rounded-xl border border-[#1F2430]/20 bg-white text-[#1F2430] placeholder:text-[#1F2430]/30 focus:outline-none focus:ring-2 focus:ring-[#C98C97]/40"
            />
          </Field>

          {/* Contact */}
          <Field label="연락처 (전화번호 또는 이메일)" error={errors.contact?.message}>
            <input
              {...register("contact")}
              placeholder="010-0000-0000"
              className="w-full px-4 py-3 rounded-xl border border-[#1F2430]/20 bg-white text-[#1F2430] placeholder:text-[#1F2430]/30 focus:outline-none focus:ring-2 focus:ring-[#C98C97]/40"
            />
          </Field>

          {/* Instagram */}
          <Field label="인스타그램 아이디 (선택)" error={errors.instagram_handle?.message}>
            <input
              {...register("instagram_handle")}
              placeholder="@username"
              className="w-full px-4 py-3 rounded-xl border border-[#1F2430]/20 bg-white text-[#1F2430] placeholder:text-[#1F2430]/30 focus:outline-none focus:ring-2 focus:ring-[#C98C97]/40"
            />
          </Field>

          {/* Job */}
          <Field label="직업" error={errors.job_title?.message}>
            <input
              {...register("job_title")}
              placeholder="뷰티 마케터"
              className="w-full px-4 py-3 rounded-xl border border-[#1F2430]/20 bg-white text-[#1F2430] placeholder:text-[#1F2430]/30 focus:outline-none focus:ring-2 focus:ring-[#C98C97]/40"
            />
          </Field>

          {/* Motivation */}
          <Field
            label="왜 이 프로그램에 신청하셨나요?"
            hint="최소 30자"
            error={errors.motivation_text?.message}
          >
            <textarea
              {...register("motivation_text")}
              rows={4}
              placeholder="예뻐지고 싶은데, 뭘 해도 나답지 않은 느낌이 들어요. 내 기준을 찾고 싶어서 신청했어요."
              className="w-full px-4 py-3 rounded-xl border border-[#1F2430]/20 bg-white text-[#1F2430] placeholder:text-[#1F2430]/30 focus:outline-none focus:ring-2 focus:ring-[#C98C97]/40 resize-none"
            />
          </Field>

          {/* Problem */}
          <Field
            label="요즘 가장 큰 스타일 / 자기이미지 고민은 무엇인가요?"
            hint="최소 30자"
            error={errors.problem_text?.message}
          >
            <textarea
              {...register("problem_text")}
              rows={4}
              placeholder="인플루언서 따라 옷을 사면 나에겐 항상 안 어울리고, 뭘 해도 '내 것'이 아닌 느낌이에요."
              className="w-full px-4 py-3 rounded-xl border border-[#1F2430]/20 bg-white text-[#1F2430] placeholder:text-[#1F2430]/30 focus:outline-none focus:ring-2 focus:ring-[#C98C97]/40 resize-none"
            />
          </Field>

          {/* Consent */}
          <div className="flex items-start gap-3">
            <input
              {...register("consent_privacy")}
              type="checkbox"
              id="consent"
              className="mt-1 w-4 h-4 accent-[#C98C97]"
            />
            <label htmlFor="consent" className="text-sm text-[#1F2430]/60 leading-relaxed">
              개인정보 수집 및 이용에 동의합니다. 수집된 정보는 DDR 프로그램 운영 목적에만
              사용되며, 프로그램 종료 후 안전하게 삭제됩니다.
            </label>
          </div>
          {errors.consent_privacy && (
            <p className="text-red-500 text-xs">{errors.consent_privacy.message}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-[#1F2430] text-[#F7F5F0] rounded-full font-semibold text-sm tracking-wide hover:bg-[#1F2430]/80 transition-all disabled:opacity-50"
          >
            {isSubmitting ? "제출 중..." : "지원서 제출하기 →"}
          </button>

          <p className="text-center text-xs text-[#1F2430]/40">
            선착순이 아닌 사연 심사를 통해 10명을 선발합니다
          </p>
        </form>
      </div>
    </main>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-[#1F2430]">
        {label}
        {hint && <span className="ml-2 text-[#1F2430]/40 font-normal text-xs">{hint}</span>}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
}
