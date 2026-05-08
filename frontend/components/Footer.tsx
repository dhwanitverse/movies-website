"use client";

import Link from "next/link";

const FOOTER_COLS = [
  [
    { label: "FAQ", href: "#" },
    { label: "Help Centre", href: "#" },
    { label: "Account", href: "/account" },
    { label: "Media Centre", href: "#" },
  ],
  [
    { label: "Investor Relations", href: "#" },
    { label: "Jobs", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Legal Notices", href: "#" },
  ],
  [
    { label: "Cookie Preferences", href: "#" },
    { label: "Corporate Information", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
  [
    { label: "Terms of Use", href: "#" },
    { label: "Accessibility", href: "#" },
    { label: "Ad Choices", href: "#" },
  ],
];

export default function Footer() {
  return (
    <footer className="border-t border-[#222] bg-[#141414] px-[5%] py-12 text-[13px] text-[#737373]">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-base">
          Questions? Call{" "}
          <a
            href="tel:0008009191694"
            className="underline hover:text-[#b3b3b3] transition-colors"
          >
            000-800-919-1694
          </a>
        </p>

        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {FOOTER_COLS.map((col, ci) => (
            <ul key={ci} className="list-none space-y-2.5 p-0 m-0">
              {col.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#737373] hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-[#505050]">
          <span>StreamVault India</span>
          <span>·</span>
          <span>© {new Date().getFullYear()} StreamVault, Inc.</span>
        </div>
      </div>
    </footer>
  );
}
