"use client";

import Link from "next/link";
import { useState } from "react";

const HERO_BG =
  "https://cdn.mos.cms.futurecdn.net/rDJegQJaCyGaYysj2g5XWY.jpg";

/* ── FAQ data ─────────────────────────────────────────────── */
const FAQ_ITEMS = [
  {
    q: "What is StreamVault?",
    a: "StreamVault is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.",
  },
  {
    q: "How much does StreamVault cost?",
    a: "Watch StreamVault on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.",
  },
  {
    q: "Where can I watch?",
    a: "Watch anywhere, anytime. Sign in with your StreamVault account to watch instantly on the web at streamvault.com from your personal computer or on any internet-connected device that offers the StreamVault app.",
  },
  {
    q: "How do I cancel?",
    a: "StreamVault is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
  },
  {
    q: "What can I watch on StreamVault?",
    a: "StreamVault has an extensive library of feature films, documentaries, TV shows, anime, award-winning StreamVault originals, and more. Watch as much as you want, anytime you want.",
  },
  {
    q: "Is StreamVault good for kids?",
    a: "The StreamVault Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space.",
  },
];

/* ── Footer links ─────────────────────────────────────────── */
const FOOTER_COLS = [
  ["FAQ", "Help Centre", "Account", "Media Centre"],
  ["Investor Relations", "Jobs", "Privacy", "Legal Notices"],
  ["Cookie Preferences", "Corporate Information", "Contact Us", ""],
  ["Language", "Terms of Use", "Accessibility", ""],
];

/* ── Features ─────────────────────────────────────────────── */
const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mx-auto mb-6">
        <rect x="2" y="8" width="44" height="30" rx="3" stroke="#E50914" strokeWidth="2.5" fill="none"/>
        <rect x="14" y="38" width="20" height="4" rx="1" stroke="#E50914" strokeWidth="2.5" fill="none"/>
        <rect x="8" y="42" width="32" height="2" rx="1" fill="#E50914"/>
        <circle cx="24" cy="23" r="5" stroke="#E50914" strokeWidth="2.5" fill="none"/>
      </svg>
    ),
    title: "Enjoy on your TV",
    sub: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mx-auto mb-6">
        <rect x="8" y="4" width="32" height="40" rx="3" stroke="#E50914" strokeWidth="2.5" fill="none"/>
        <path d="M24 14 L24 30 M17 23 L24 30 L31 23" stroke="#E50914" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="13" y="34" width="22" height="3" rx="1.5" fill="#E50914"/>
      </svg>
    ),
    title: "Download your shows to watch offline",
    sub: "Save your favourites easily and always have something to watch.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mx-auto mb-6">
        <circle cx="24" cy="17" r="9" stroke="#E50914" strokeWidth="2.5" fill="none"/>
        <path d="M6 44c0-9.94 8.06-18 18-18s18 8.06 18 18" stroke="#E50914" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
        <path d="M32 10 L36 14 M36 10 L32 14" stroke="#E50914" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Create profiles for kids",
    sub: "Send kids on adventures with their favourite characters in a space made just for them.",
  },
];

/* ── Accordion item ───────────────────────────────────────── */
function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`accordion-item mb-[2px] cursor-pointer select-none ${open ? "open" : ""}`}
      style={{ background: open ? "#454545" : "#2D2D2D" }}
      onClick={() => setOpen(!open)}
    >
      <div
        className="flex items-center justify-between"
        style={{ padding: "20px 24px", color: "#fff", fontSize: "20px" }}
      >
        <span>{q}</span>
        <span
          style={{
            fontSize: "28px",
            fontWeight: 300,
            lineHeight: 1,
            transition: "transform 300ms ease",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            flexShrink: 0,
            marginLeft: "16px",
          }}
        >
          +
        </span>
      </div>
      <div className="accordion-answer">
        <p style={{ padding: "0 24px 20px", fontSize: "18px", color: "#CCCCCC", lineHeight: 1.6 }}>
          {a}
        </p>
      </div>
    </div>
  );
}

/* ── Landing page ─────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <div className="page-enter" style={{ background: "#141414", minHeight: "100vh" }}>

      {/* ── HERO SECTION ── */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Background image + overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url('${HERO_BG}')`,
            backgroundSize: "cover",
            backgroundPosition: "center top",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
          }}
        />
        {/* Bottom fade to bg */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "200px",
            background: "linear-gradient(to top, #141414, transparent)",
          }}
        />

        {/* Navbar */}
        <nav
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 5%",
          }}
        >
          <span
            className="navbar-logo-lg"
            style={{ color: "#E50914", fontWeight: 900, fontSize: "28px", letterSpacing: "0.05em" }}
          >
            STREAMVAULT
          </span>
          <Link
            href="/login"
            style={{
              color: "#fff",
              background: "transparent",
              border: "1px solid #fff",
              borderRadius: "4px",
              padding: "8px 20px",
              fontSize: "15px",
              fontWeight: 600,
              transition: "background 200ms ease, color 200ms ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#fff";
              (e.currentTarget as HTMLElement).style.color = "#000";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = "#fff";
            }}
          >
            Sign In
          </Link>
        </nav>

        {/* Hero content */}
        <div
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 20px",
            paddingTop: "clamp(0px, 5vh, 60px)",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: 800,
              color: "#fff",
              maxWidth: "640px",
              lineHeight: 1.2,
              margin: "0 auto",
            }}
          >
            Unlimited movies, shows, and more.
          </h1>
          <p
            style={{
              color: "#B3B3B3",
              fontSize: "clamp(16px, 2vw, 20px)",
              marginTop: "16px",
              textAlign: "center",
            }}
          >
            Watch anywhere. Cancel anytime.
          </p>
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "32px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <Link href="/signup" className="btn btn-accent" style={{ fontSize: "clamp(15px, 1.5vw, 18px)" }}>
              Get Started
            </Link>
            <Link href="/browse" className="btn btn-outline-white" style={{ fontSize: "clamp(15px, 1.5vw, 18px)" }}>
              Browse Demo
            </Link>
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div style={{ height: "8px", background: "#222222", width: "100%" }} />

      {/* ── FEATURES SECTION ── */}
      <section
        style={{
          padding: "70px 5%",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "40px",
        }}
      >
        {FEATURES.map((f) => (
          <div key={f.title} style={{ textAlign: "center" }}>
            {f.icon}
            <h2 style={{ color: "#fff", fontSize: "28px", fontWeight: 700, lineHeight: 1.2 }}>
              {f.title}
            </h2>
            <p style={{ color: "#B3B3B3", fontSize: "18px", marginTop: "12px", lineHeight: 1.6 }}>
              {f.sub}
            </p>
          </div>
        ))}
      </section>

      {/* ── DIVIDER ── */}
      <div style={{ height: "8px", background: "#222222", width: "100%" }} />

      {/* ── FAQ SECTION ── */}
      <section
        style={{
          padding: "70px 5%",
          maxWidth: "800px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontSize: "36px",
            fontWeight: 700,
            textAlign: "center",
            marginBottom: "24px",
          }}
        >
          Frequently Asked Questions
        </h2>
        {FAQ_ITEMS.map((item) => (
          <AccordionItem key={item.q} q={item.q} a={item.a} />
        ))}
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          background: "#141414",
          borderTop: "1px solid #222",
          padding: "50px 5%",
          color: "#737373",
          fontSize: "13px",
        }}
      >
        <p style={{ fontSize: "16px", marginBottom: "24px" }}>
          Questions? Call{" "}
          <a href="tel:0008009191694" style={{ color: "#737373", textDecoration: "underline" }}>
            000-800-919-1694
          </a>
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          {FOOTER_COLS.map((col, ci) => (
            <ul key={ci} style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {col.map((link, li) =>
                link ? (
                  <li key={li} style={{ marginBottom: "10px" }}>
                    <a
                      href="#"
                      style={{ color: "#737373", textDecoration: "none" }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.textDecoration = "underline")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.textDecoration = "none")
                      }
                    >
                      {link}
                    </a>
                  </li>
                ) : null
              )}
            </ul>
          ))}
        </div>
        <p style={{ marginTop: "16px", color: "#737373" }}>
          StreamVault India © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
