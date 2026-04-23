import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-[#F7F5F0] flex flex-col items-center justify-center text-center px-6">
      <div className="max-w-md">
        <div className="w-16 h-16 rounded-full bg-[#D8A7B1]/30 flex items-center justify-center mx-auto mb-8">
          <span className="text-2xl">✨</span>
        </div>
        <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-4">Submitted</p>
        <h1 className="text-3xl font-bold text-[#1F2430] mb-4 leading-snug">
          지원서가<br />제출되었어요
        </h1>
        <p className="text-sm text-[#1F2430]/50 leading-relaxed mb-10">
          사연을 꼼꼼히 읽고 선발 결과를 연락처로 알려드릴게요.<br />
          10명의 여정이 시작될 때 함께하길 바랍니다.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-4 bg-[#1F2430] text-[#F7F5F0] rounded-full text-sm font-semibold hover:bg-[#1F2430]/80 transition-all"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
