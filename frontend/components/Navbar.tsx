"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", href: "/browse" },
  { label: "TV Shows", href: "/browse?type=tv" },
  { label: "Movies", href: "/browse?type=movie" },
  { label: "New & Popular", href: "/browse?type=popular" },
  { label: "My List", href: "/my-list" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  /* ── scroll listener ──────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── close profile dropdown on outside click ──────── */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[9999] flex items-center h-[68px] px-4 md:px-[60px] transition-colors duration-300"
        animate={{
          backgroundColor: scrolled
            ? "rgba(11, 11, 11, 0.95)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{
          backgroundImage: scrolled
            ? "none"
            : "linear-gradient(to bottom, rgba(0,0,0,0.7) 10%, transparent)",
        }}
      >
        {/* ── Logo ── */}
        <Link
          href="/browse"
          className="text-[#E50914] font-black text-xl md:text-2xl tracking-wider mr-6 md:mr-12 shrink-0"
        >
          STREAMVAULT
        </Link>

        {/* ── Desktop nav links ── */}
        <div className="hidden md:flex items-center gap-5 flex-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || pathname?.startsWith(link.href + "?");
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-white font-bold"
                    : "text-[#e5e5e5] hover:text-[#b3b3b3]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* ── Right side icons ── */}
        <div className="flex items-center gap-3 ml-auto">
          {/* Search */}
          <button
            onClick={() => router.push("/search")}
            className="text-white hover:text-[#b3b3b3] transition-colors p-1"
            aria-label="Search"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {/* Notifications */}
          <button
            className="text-white hover:text-[#b3b3b3] transition-colors p-1 hidden sm:block"
            aria-label="Notifications"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>

          {/* Profile avatar + dropdown */}
          <div ref={profileRef} className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 group"
              aria-label="Profile menu"
            >
              <div className="w-8 h-8 rounded bg-gradient-to-br from-[#E50914] to-[#b81d24] flex items-center justify-center text-white text-sm font-bold">
                U
              </div>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                className={`hidden sm:block transition-transform duration-200 ${
                  profileOpen ? "rotate-180" : ""
                }`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute top-full right-0 mt-3 w-[200px] bg-[#0b0b0b]/95 backdrop-blur-xl border border-[#333] rounded-md py-2 shadow-2xl"
                >
                  <DropdownItem label="Manage Profiles" onClick={() => { setProfileOpen(false); router.push("/profiles"); }} />
                  <DropdownItem label="Account" onClick={() => { setProfileOpen(false); router.push("/account"); }} />
                  <div className="h-px bg-[#333] my-1" />
                  <DropdownItem label="Sign out of StreamVault" onClick={() => { setProfileOpen(false); router.push("/login"); }} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-1 ml-1"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[10000]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-[#0b0b0b]/98 backdrop-blur-xl z-[10001] flex flex-col p-6"
            >
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="self-end text-white mb-8"
                aria-label="Close menu"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-white text-lg font-medium py-3 px-4 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-[#333]">
                <button
                  onClick={() => { setMobileMenuOpen(false); router.push("/profiles"); }}
                  className="text-[#b3b3b3] text-sm py-2 w-full text-left hover:text-white transition-colors"
                >
                  Manage Profiles
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); router.push("/login"); }}
                  className="text-[#b3b3b3] text-sm py-2 w-full text-left hover:text-white transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Dropdown item ────────────────────────────────── */
function DropdownItem({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-4 py-2 text-sm text-[#e5e5e5] hover:bg-white/10 transition-colors"
    >
      {label}
    </button>
  );
}
