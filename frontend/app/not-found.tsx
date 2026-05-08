import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found – StreamVault",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#141414] px-6 text-center">
      <h1 className="text-8xl font-black text-[#E50914] mb-4">404</h1>
      <h2 className="text-3xl font-bold text-white mb-4">Lost your way?</h2>
      <p className="max-w-md text-lg text-[#b3b3b3] mb-10 leading-relaxed">
        Sorry, we can&apos;t find that page. You&apos;ll find lots to explore on
        the home page.
      </p>
      <Link
        href="/browse"
        className="rounded bg-white px-8 py-3 text-lg font-bold text-[#141414] transition-colors hover:bg-[#e5e5e5]"
      >
        StreamVault Home
      </Link>
      <p className="mt-8 text-sm text-[#737373]">
        Error Code: <span className="font-medium text-[#b3b3b3]">NSES-404</span>
      </p>
    </main>
  );
}
