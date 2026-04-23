"use client";

export default function CopyLinkButton({ link }: { link: string }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(link).then(() => {
      alert("링크 복사됨:\n" + link);
    });
  };

  return (
    <button
      onClick={handleCopy}
      className="px-3 py-1.5 text-xs rounded-full bg-[#C98C97]/20 text-[#C98C97] font-semibold hover:bg-[#C98C97]/30 transition-all"
    >
      링크 복사
    </button>
  );
}
