"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

const HERO_BG =
  "https://cdn.mos.cms.futurecdn.net/rDJegQJaCyGaYysj2g5XWY.jpg";

/* ── Float-label input ───────────────────────────────────── */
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

/* ── Eye icon ────────────────────────────────────────────── */
function EyeIcon({ show }: { show: boolean }) {
  return show ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="1" y1="1" x2="23" y2="23" />
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/* ── Password strength ───────────────────────────────────── */
function getStrength(pw: string): number {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

const STRENGTH_COLORS = ["", "#E50914", "#f0a500", "#f0a500", "#46d369"];
const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"];

function StrengthBar({ password }: { password: string }) {
  const s = getStrength(password);
  if (!password) return null;
  return (
    <div style={{ marginTop: "8px" }}>
      <div style={{ display: "flex", gap: "4px", marginBottom: "4px" }}>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="strength-bar"
            style={{
              background: i <= s ? STRENGTH_COLORS[s] : "#555",
              height: "4px",
              flex: 1,
              borderRadius: "2px",
              transition: "background 300ms ease",
            }}
          />
        ))}
      </div>
      <p style={{ color: STRENGTH_COLORS[s], fontSize: "12px" }}>
        {STRENGTH_LABELS[s]}
      </p>
    </div>
  );
}

/* ── Plan card ───────────────────────────────────────────── */
const PLANS = [
  {
    id: "basic",
    label: "Basic",
    price: "₹149/month",
    features: ["480p video quality", "1 device at a time", "Downloads unavailable"],
  },
  {
    id: "standard",
    label: "Standard",
    price: "₹499/month",
    features: ["1080p video quality", "2 devices at a time", "Downloads available"],
    popular: true,
  },
  {
    id: "premium",
    label: "Premium",
    price: "₹649/month",
    features: ["4K + HDR quality", "4 devices at a time", "Unlimited downloads"],
  },
];

/* ── Progress bar ────────────────────────────────────────── */
function ProgressBar({ step, total }: { step: number; total: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "4px",
        background: "#333",
        borderRadius: "2px",
        marginBottom: "32px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${(step / total) * 100}%`,
          height: "100%",
          background: "#E50914",
          borderRadius: "2px",
          transition: "width 300ms ease",
        }}
      />
    </div>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function nextStep() {
    setError("");
    if (step === 1 && !email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    if (step === 1) {
      setStep(2);
    }
  }

  async function handleFinish(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPw) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/register", { email, password });
      await api.post("/auth/login", { email, password });
      router.push("/profiles");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  const STEP_TITLES = [
    "Create your account",
    "Create a password",
  ];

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
      {/* Background */}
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
        <Link href="/" style={{ color: "#E50914", fontWeight: 900, fontSize: "28px", letterSpacing: "0.05em", textDecoration: "none" }}>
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
            padding: "clamp(32px, 5vw, 60px) clamp(20px, 5vw, 68px)",
            transition: "max-width 300ms ease",
          }}
        >
          <ProgressBar step={step} total={2} />

          <h1 style={{ color: "#fff", fontSize: "28px", fontWeight: 700, marginBottom: "8px" }}>
            {STEP_TITLES[step - 1]}
          </h1>

          {step === 1 && (
            <p style={{ color: "#B3B3B3", fontSize: "16px", marginBottom: "24px" }}>
              Just a few more steps and you're done. We hate paperwork too.
            </p>
          )}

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
              }}
            >
              {error}
            </div>
          )}

          {/* Step 1 — Email */}
          {step === 1 && (
            <>
              <FloatInput id="su-email" label="Email address" type="email" value={email} onChange={setEmail} />
              <button
                id="signup-step1-continue"
                onClick={nextStep}
                style={{
                  width: "100%", height: "50px", background: "#E50914", color: "#fff",
                  fontSize: "16px", fontWeight: 700, borderRadius: "4px", border: "none",
                  cursor: "pointer", transition: "background 200ms ease",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#B81D24")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "#E50914")}
              >
                Continue
              </button>
            </>
          )}

          {/* Step 2 — Password */}
          {step === 2 && (
            <form onSubmit={handleFinish}>
              <FloatInput
                id="su-password"
                label="Create password"
                type={showPw ? "text" : "password"}
                value={password}
                onChange={setPassword}
                rightElement={
                  <button type="button" onClick={() => setShowPw(!showPw)} style={{ color: "#8c8c8c", lineHeight: 0, background: "none", border: "none", cursor: "pointer" }}>
                    <EyeIcon show={showPw} />
                  </button>
                }
              />
              <StrengthBar password={password} />
              <div style={{ marginTop: "16px" }}>
                <FloatInput id="su-confirm-pw" label="Confirm password" type="password" value={confirmPw} onChange={setConfirmPw} />
              </div>
              <button
                id="signup-step2-submit"
                type="submit"
                disabled={loading}
                style={{
                  width: "100%", height: "50px", background: "#E50914", color: "#fff",
                  fontSize: "16px", fontWeight: 700, borderRadius: "4px", border: "none",
                  cursor: loading ? "not-allowed" : "pointer", marginTop: "16px", transition: "background 200ms ease", opacity: loading ? 0.8 : 1
                }}
                onMouseEnter={(e) => { if (!loading) (e.currentTarget as HTMLElement).style.background = "#B81D24"; }}
                onMouseLeave={(e) => { if (!loading) (e.currentTarget as HTMLElement).style.background = "#E50914"; }}
              >
                {loading ? "Processing..." : "Sign Up"}
              </button>
            </form>
          )}

          <p style={{ color: "#737373", fontSize: "14px", textAlign: "center", marginTop: "24px" }}>
            Already have an account?{" "}
            <Link href="/login" style={{ color: "#fff", textDecoration: "none" }}>Sign in.</Link>
          </p>

          {step > 1 && (
            <button
              onClick={() => { setError(""); setStep(step - 1); }}
              style={{ color: "#B3B3B3", fontSize: "13px", marginTop: "12px", display: "block", width: "100%", textAlign: "center", background: "none", border: "none", cursor: "pointer" }}
            >
              ← Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

