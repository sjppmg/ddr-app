import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[#F7F5F0] text-[#1F2430]">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#F7F5F0]/90 backdrop-blur-sm border-b border-[#1F2430]/10">
        <span className="text-sm font-semibold tracking-widest uppercase text-[#1F2430]">
          DDR
        </span>
        <Link
          href="/apply"
          className="text-sm px-5 py-2 bg-[#1F2430] text-[#F7F5F0] rounded-full hover:bg-[#1F2430]/80 transition-colors"
        >
          지원하기
        </Link>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center min-h-screen px-6 pt-20 text-center">
        <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-6">
          Gentle Soul Beauty
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight text-[#1F2430] mb-6 max-w-2xl">
          예뻐지고 싶어<br />
          돈은 썼는데,<br />
          <span className="text-[#C98C97]">남는 건 후회뿐이라면?</span>
        </h1>
        <p className="text-base md:text-lg text-[#1F2430]/60 max-w-md mb-10 leading-relaxed">
          나만의 기준을 만들어주는 3일 뷰티 프로그램<br />
          <strong className="text-[#1F2430]">DDR</strong> — Discover · Define · Reveal
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/apply"
            className="px-8 py-4 bg-[#1F2430] text-[#F7F5F0] rounded-full text-sm font-semibold tracking-wide hover:bg-[#1F2430]/80 transition-all"
          >
            지금 신청하기 →
          </Link>
          <Link
            href="/program"
            className="px-8 py-4 border border-[#1F2430]/20 text-[#1F2430] rounded-full text-sm font-semibold tracking-wide hover:bg-[#1F2430]/5 transition-all"
          >
            프로그램 보기
          </Link>
        </div>
        <p className="mt-6 text-xs text-[#1F2430]/40">
          사연 심사를 통해 10명 선발 · 3주 프로그램
        </p>
      </section>

      {/* Problem Section */}
      <section className="px-6 py-24 bg-[#1F2430] text-[#F7F5F0]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-8">The Problem</p>
          <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-8">
            저장은 많고,<br />구매도 했는데,<br />
            <span className="text-[#D8A7B1]">왜 항상 실패할까요?</span>
          </h2>
          <p className="text-[#F7F5F0]/60 text-base leading-relaxed mb-12">
            트렌드를 따라도, 친구 추천을 받아도, 인플루언서를 따라해도<br />
            결국 &quot;나에게 맞지 않는&quot; 느낌이 드는 이유는 하나입니다.<br />
            <strong className="text-[#F7F5F0]">자기 기준이 없기 때문</strong>이에요.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { icon: "💭", title: "정보 과잉", desc: "넘치는 뷰티 정보 속에서 정작 나에게 맞는 건 무엇인지 알 수 없어요." },
              { icon: "👁", title: "자기 기준 부재", desc: "타인의 평가와 트렌드에 의존하며 나다운 매력을 잃어가고 있어요." },
              { icon: "🔄", title: "반복 후회 소비", desc: "사고 후회하고, 또 사고 후회하는 패턴이 자신감을 갉아먹어요." },
            ].map((item) => (
              <div key={item.title} className="bg-[#F7F5F0]/5 rounded-2xl p-6">
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-[#F7F5F0] mb-2">{item.title}</h3>
                <p className="text-sm text-[#F7F5F0]/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Structure */}
      <section className="px-6 py-24 bg-[#F7F5F0]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs tracking-widest uppercase text-[#C98C97] mb-8">3-Day Program</p>
          <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-12 text-[#1F2430]">
            3단계로 만드는<br />나만의 기준
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              {
                day: "Day 1",
                title: "Discover Yourself",
                color: "bg-[#D8A7B1]/20 border-[#D8A7B1]",
                accent: "text-[#C98C97]",
                desc: "심리 진단을 통해 내가 왜 반복해서 실패했는지 파악합니다. 자기 이미지, 소비 동기, 외부 의존 패턴을 분석해요.",
              },
              {
                day: "Day 2",
                title: "Define Your Identity",
                color: "bg-[#C9A96E]/20 border-[#C9A96E]",
                accent: "text-[#C9A96E]",
                desc: "오프라인 그룹 세션. 체형·인상·컬러 등 객관적 외형 데이터와 첫인상 투표를 통해 '남이 보는 나'를 확인합니다.",
              },
              {
                day: "Day 3",
                title: "Reveal Your Beauty",
                color: "bg-[#1F2430]/10 border-[#1F2430]",
                accent: "text-[#1F2430]",
                desc: "심리+외형 결과를 통합한 개인 기준 리포트를 받습니다. 추천 헤어·메이크업·실루엣과 나만의 쇼핑 기준을 정의해요.",
              },
            ].map((item) => (
              <div key={item.day} className={`rounded-2xl p-6 border ${item.color}`}>
                <p className={`text-xs font-bold tracking-widest uppercase mb-2 ${item.accent}`}>
                  {item.day}
                </p>
                <h3 className="font-bold text-[#1F2430] mb-3">{item.title}</h3>
                <p className="text-sm text-[#1F2430]/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 bg-[#1F2430] text-center">
        <p className="text-xs tracking-widest uppercase text-[#C9A96E] mb-6">Limited · 10 spots only</p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#F7F5F0] mb-4">
          Don&apos;t change you.
        </h2>
        <p className="text-3xl md:text-4xl font-bold text-[#D8A7B1] mb-8">
          Just reveal the essence of you.
        </p>
        <p className="text-[#F7F5F0]/50 text-sm mb-10">
          사연 심사 기반 선발 · 10명 한정 · 3주 과정
        </p>
        <Link
          href="/apply"
          className="inline-block px-10 py-5 bg-[#C98C97] text-[#F7F5F0] rounded-full text-base font-semibold tracking-wide hover:bg-[#D8A7B1] transition-all"
        >
          나의 기준 만들러 가기 →
        </Link>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 bg-[#F7F5F0] text-center border-t border-[#1F2430]/10">
        <p className="text-xs text-[#1F2430]/40">
          © 2025 Gentle Soul Beauty · DDR Program
        </p>
      </footer>
    </main>
  );
}
