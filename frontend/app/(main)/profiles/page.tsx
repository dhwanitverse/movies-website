"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import type { Profile } from "@/lib/types";

/* Avatar colors for generated avatars */
const AVATAR_COLORS = [
  "#E50914", "#1F9B5E", "#0071EB", "#F5A623",
  "#9B59B6", "#E67E22", "#1ABC9C", "#E91E63",
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getColor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % AVATAR_COLORS.length;
  return AVATAR_COLORS[h];
}

function ProfileTile({
  name,
  avatar,
  onClick,
  isKids = false,
}: {
  name: string;
  avatar?: string;
  onClick: () => void;
  isKids?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "160px",
        background: "none",
        border: "none",
        cursor: "pointer",
        textAlign: "center",
        padding: 0,
      }}
    >
      <div
        style={{
          width: "160px",
          height: "160px",
          borderRadius: "4px",
          border: `2px solid ${hovered ? "#fff" : "transparent"}`,
          transform: hovered ? "scale(1.05)" : "scale(1)",
          transition: "all 200ms ease",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: avatar ? "transparent" : getColor(name),
          position: "relative",
        }}
      >
        {avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatar} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <span style={{ color: "#fff", fontSize: "52px", fontWeight: 700, lineHeight: 1 }}>
            {getInitials(name)}
          </span>
        )}
        {isKids && (
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background: "#1F9B5E",
              color: "#fff",
              fontSize: "11px",
              fontWeight: 700,
              padding: "3px 0",
            }}
          >
            KIDS
          </div>
        )}
      </div>
      <p
        style={{
          color: hovered ? "#fff" : "#B3B3B3",
          fontSize: "16px",
          marginTop: "12px",
          transition: "color 200ms ease",
          fontWeight: 400,
        }}
      >
        {name}
      </p>
    </button>
  );
}

function AddProfileTile({ onClick }: { onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "160px",
        background: "none",
        border: "none",
        cursor: "pointer",
        textAlign: "center",
        padding: 0,
      }}
    >
      <div
        style={{
          width: "160px",
          height: "160px",
          borderRadius: "4px",
          border: `2px dashed ${hovered ? "#fff" : "#737373"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "border-color 200ms ease",
        }}
      >
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={hovered ? "#fff" : "#737373"} strokeWidth="1.5" style={{ transition: "stroke 200ms ease" }}>
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </div>
      <p
        style={{
          color: hovered ? "#fff" : "#737373",
          fontSize: "16px",
          marginTop: "12px",
          transition: "color 200ms ease",
        }}
      >
        Add Profile
      </p>
    </button>
  );
}

/* ── Add Profile modal ──────────────────────────────────── */
function AddProfileModal({
  onClose,
  onAdded,
}: {
  onClose: () => void;
  onAdded: () => void;
}) {
  const [name, setName] = useState("");
  const [isKids, setIsKids] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAdd() {
    if (!name.trim()) { setError("Enter a profile name."); return; }
    setLoading(true);
    try {
      await api.post("/profiles", { name: name.trim(), isKids });
      onAdded();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create profile");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.8)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: "fadeIn 200ms ease",
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#1A1A1A",
          borderRadius: "8px",
          padding: "40px",
          width: "100%",
          maxWidth: "400px",
          margin: "0 20px",
          animation: "scaleIn 200ms ease",
        }}
      >
        <h2 style={{ color: "#fff", fontSize: "24px", fontWeight: 700, marginBottom: "24px" }}>
          Add Profile
        </h2>
        {error && (
          <p style={{ color: "#E50914", fontSize: "14px", marginBottom: "12px" }}>{error}</p>
        )}
        <div style={{ position: "relative", width: "100%", marginBottom: "16px" }}>
          <input
            placeholder="Profile name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            style={{
              width: "100%",
              height: "50px",
              background: "#333",
              border: "1px solid #737373",
              borderRadius: "4px",
              color: "#fff",
              fontSize: "16px",
              padding: "0 16px",
              outline: "none",
            }}
            autoFocus
          />
        </div>
        <label style={{ display: "flex", alignItems: "center", gap: "8px", color: "#B3B3B3", fontSize: "14px", cursor: "pointer", marginBottom: "24px" }}>
          <input type="checkbox" checked={isKids} onChange={(e) => setIsKids(e.target.checked)} style={{ accentColor: "#E50914" }} />
          Kids profile
        </label>
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={handleAdd}
            disabled={loading}
            style={{
              flex: 1, height: "44px", background: "#fff", color: "#141414",
              fontWeight: 700, fontSize: "15px", borderRadius: "4px", border: "none",
              cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.8 : 1,
            }}
          >
            {loading ? "Adding…" : "Add"}
          </button>
          <button
            onClick={onClose}
            style={{
              flex: 1, height: "44px", background: "transparent", color: "#fff",
              fontWeight: 600, fontSize: "15px", borderRadius: "4px",
              border: "1px solid #737373", cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Profiles page ──────────────────────────────────────── */
export default function ProfilesPage() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [managing, setManaging] = useState(false);

  async function load() {
    try {
      const me = await api.get("/users/me");
      setProfiles(me.profiles ?? []);
    } catch {
      router.replace("/login");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  function chooseProfile(id: string) {
    if (managing) return;
    localStorage.setItem("activeProfileId", id);
    router.push("/browse");
  }

  function pid(p: Profile) { return p.id ?? p._id ?? ""; }

  if (loading) {
    return (
      <main style={{ minHeight: "100vh", background: "#141414", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "#B3B3B3", fontSize: "18px" }}>Loading profiles…</p>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#141414",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
      }}
    >
      <h1
        style={{
          color: "#fff",
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: 400,
          marginBottom: "40px",
          textAlign: "center",
        }}
      >
        Who&apos;s watching?
      </h1>

      {/* Profile grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          justifyContent: "center",
          maxWidth: "1000px",
        }}
      >
        {profiles.map((p) => (
          <ProfileTile
            key={pid(p)}
            name={p.name}
            avatar={p.avatar}
            isKids={p.isKids}
            onClick={() => chooseProfile(pid(p))}
          />
        ))}
        <AddProfileTile onClick={() => setShowAddModal(true)} />
      </div>

      {/* Manage Profiles button */}
      <button
        onClick={() => setManaging(!managing)}
        style={{
          marginTop: "40px",
          color: managing ? "#fff" : "#B3B3B3",
          background: "transparent",
          border: `1px solid ${managing ? "#fff" : "#B3B3B3"}`,
          borderRadius: "4px",
          padding: "8px 24px",
          fontSize: "16px",
          cursor: "pointer",
          transition: "all 200ms ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.color = "#fff";
          (e.currentTarget as HTMLElement).style.borderColor = "#fff";
        }}
        onMouseLeave={(e) => {
          if (!managing) {
            (e.currentTarget as HTMLElement).style.color = "#B3B3B3";
            (e.currentTarget as HTMLElement).style.borderColor = "#B3B3B3";
          }
        }}
      >
        {managing ? "Done" : "Manage Profiles"}
      </button>

      {showAddModal && (
        <AddProfileModal
          onClose={() => setShowAddModal(false)}
          onAdded={async () => {
            setShowAddModal(false);
            await load();
          }}
        />
      )}

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </main>
  );
}
