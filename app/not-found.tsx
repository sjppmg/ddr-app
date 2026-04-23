import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F7F5F0] flex flex-col items-center justify-center text-center px-6">
      <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-4">404</p>
      <h1 className="text-3xl font-bold text-[#1F2430] mb-4">페이지를 찾을 수 없어요</h1>
      <p className="text-sm text-[#1F2430]/50 mb-8">링크가 잘못되었거나 만료되었을 수 있어요.</p>
      <Link href="/" className="px-8 py-4 bg-[#1F2430] text-[#F7F5F0] rounded-full text-sm font-semibold hover:bg-[#1F2430]/80 transition-all">
        홈으로 →
      </Link>
    </main>
  );
}
