"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

/* ── Floating label input ────────────────────────────────── */
function FloatInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  rightElement,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  rightElement?: React.ReactNode;
}) {
  return (
    <div className="float-label-wrap" style={{ marginBottom: "16px" }}>
      <input
        id={id}
        className="float-label-input"
        type={type}
        placeholder=" "
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ paddingRight: rightElement ? "48px" : "16px" }}
        autoComplete={type === "password" ? "current-password" : "email"}
      />
      <label className="float-label" htmlFor={id}>
        {label}
      </label>
      {rightElement && (
        <div
          style={{
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
          }}
        >
          {rightElement}
        </div>
      )}
    </div>
  );
}

function EyeIcon({ show }: { show: boolean }) {
  return show ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/* ── HERO_BG — external CDN image ───────────────────────── */
const HERO_BG =
  "https://cdn.mos.cms.futurecdn.net/rDJegQJaCyGaYysj2g5XWY.jpg";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("user@demo.com");
  const [password, setPassword] = useState("user1234");
  const [showPw, setShowPw] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/login", { email, password });
      router.push("/profiles");
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Login failed. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#141414",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Background + overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url('${HERO_BG}')`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />

      {/* Navbar */}
      <nav style={{ position: "relative", zIndex: 10, padding: "24px 5%" }}>
        <Link
          href="/"
          style={{ color: "#E50914", fontWeight: 900, fontSize: "28px", letterSpacing: "0.05em" }}
        >
          STREAMVAULT
        </Link>
      </nav>

      {/* Card */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          flex: 1,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "0 20px 80px",
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.75)",
            borderRadius: "4px",
            width: "100%",
            maxWidth: "450px",
            marginTop: "60px",
            padding: "60px 68px",
          }}
        >
          <h1 style={{ color: "#fff", fontSize: "32px", fontWeight: 700, marginBottom: "28px" }}>
            Sign In
          </h1>

          {error && (
            <div
              style={{
                background: "rgba(229,9,20,0.15)",
                border: "1px solid #E50914",
                borderRadius: "4px",
                padding: "12px 16px",
                marginBottom: "16px",
                color: "#ff8080",
                fontSize: "14px",
                lineHeight: 1.5,
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <FloatInput
              id="login-email"
              label="Email or phone number"
              type="email"
              value={email}
              onChange={setEmail}
            />
            <FloatInput
              id="login-password"
              label="Password"
              type={showPw ? "text" : "password"}
              value={password}
              onChange={setPassword}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  style={{ color: "#8c8c8c", lineHeight: 0, background: "none", border: "none", cursor: "pointer" }}
                >
                  <EyeIcon show={showPw} />
                </button>
              }
            />

            <button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                height: "50px",
                background: "#E50914",
                color: "#fff",
                fontSize: "16px",
                fontWeight: 700,
                borderRadius: "4px",
                border: "none",
                marginTop: "24px",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.8 : 1,
                transition: "background 200ms ease",
              }}
              onMouseEnter={(e) => {
                if (!loading) (e.currentTarget as HTMLElement).style.background = "#B81D24";
              }}
              onMouseLeave={(e) => {
                if (!loading) (e.currentTarget as HTMLElement).style.background = "#E50914";
              }}
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          {/* Remember me + Forgot password */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "12px",
            }}
          >
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                color: "#B3B3B3",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ accentColor: "#E50914", width: "14px", height: "14px" }}
              />
              Remember me
            </label>
            <a href="#" style={{ color: "#B3B3B3", fontSize: "13px" }}>
              Forgot password?
            </a>
          </div>

          {/* OR divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              margin: "24px 0 16px",
            }}
          >
            <div style={{ flex: 1, height: "1px", background: "#737373" }} />
            <span style={{ color: "#737373", fontSize: "13px" }}>OR</span>
            <div style={{ flex: 1, height: "1px", background: "#737373" }} />
          </div>

          {/* New to StreamVault */}
          <p style={{ color: "#737373", fontSize: "16px", textAlign: "center" }}>
            New to StreamVault?{" "}
            <Link href="/signup" style={{ color: "#fff", fontWeight: 500 }}>
              Sign up now.
            </Link>
          </p>

          {/* Demo Login Button */}
          <button
            type="button"
            onClick={async () => {
              setEmail("user@demo.com");
              setPassword("user1234");
              setLoading(true);
              setError("");
              try {
                await api.post("/auth/login", { email: "user@demo.com", password: "user1234" });
                router.push("/profiles");
              } catch (err) {
                const msg = err instanceof Error ? err.message : "Login failed. Please try again.";
                setError(msg);
              } finally {
                setLoading(false);
              }
            }}
            style={{
              width: "100%",
              height: "44px",
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.3)",
              color: "#fff",
              fontSize: "14px",
              fontWeight: 600,
              borderRadius: "4px",
              marginTop: "24px",
              cursor: "pointer",
              transition: "background 200ms ease",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.2)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)")}
          >
            Use Demo Account (Testing)
          </button>
        </div>
      </div>
    </div>
  );
}
