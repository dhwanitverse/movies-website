"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  getImageUrl,
  getGenreNames,
  getMoodTags,
  getCast,
  MOCK_FALLBACK_DATA,
  Movie,
} from "@/lib/tmdb";

interface MovieModalProps {
  item: Movie | null;
  onClose: () => void;
}

export default function MovieModal({ item, onClose }: MovieModalProps) {
  const router = useRouter();

  /* ── Similar titles: pick movies sharing at least one genre, exclude self ── */
  const similarTitles = useMemo(() => {
    if (!item) return [];
    const shared = MOCK_FALLBACK_DATA.filter(
      (m) =>
        m.id !== item.id &&
        m.genre_ids.some((gid) => item.genre_ids.includes(gid))
    );
    // Shuffle deterministically per item
    const shuffled = [...shared].sort(
      (a, b) => ((a.id * 7 + item.id) % 13) - ((b.id * 7 + item.id) % 13)
    );
    return shuffled.slice(0, 6);
  }, [item]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (item) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const genres = getGenreNames(item.genre_ids);
  const moods = getMoodTags(item.genre_ids);
  const cast = getCast(item.id);
  const year = (item.release_date || item.first_air_date)?.substring(0, 4);
  const matchPercent = Math.round(item.vote_average * 10);
  const isTV = item.media_type === "tv" || !!item.first_air_date;
  const duration = isTV ? `${Math.floor(item.popularity / 200) + 1} Season${Math.floor(item.popularity / 200) >= 1 ? "s" : ""}` : `${Math.floor(item.vote_count / 15000) + 1}h ${(item.id % 50) + 10}m`;

  return (
    <div
      className="modal-backdrop"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.7)",
        zIndex: 9999,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "32px",
        paddingBottom: "32px",
        overflowY: "auto",
        animation: "modalFadeIn 200ms ease",
      }}
      onClick={onClose}
    >
      <div
        className="modal-content"
        style={{
          width: "100%",
          maxWidth: "850px",
          backgroundColor: "#181818",
          borderRadius: "8px",
          boxShadow: "0 14px 40px rgba(0,0,0,0.9)",
          overflow: "hidden",
          position: "relative",
          animation: "modalPop 300ms cubic-bezier(0.2, 0.8, 0.2, 1)",
          marginBottom: "60px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            backgroundColor: "#181818",
            color: "white",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 10,
            boxShadow: "0 2px 10px rgba(0,0,0,0.5)",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Hero Image Section */}
        <div style={{ width: "100%", position: "relative", aspectRatio: "16/9" }}>
          <img
            src={getImageUrl(item.backdrop_path || item.poster_path, "original")}
            alt={item.title || item.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "60%", background: "linear-gradient(to top, #181818, transparent)" }} />

          <div style={{ position: "absolute", bottom: "40px", left: "48px", right: "48px" }}>
            <h2 style={{ color: "white", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, marginBottom: "24px", textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}>
              {item.title || item.name}
            </h2>
            <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
              <button
                onClick={() => router.push("/watch")}
                style={{ background: "white", color: "black", padding: "12px 32px", borderRadius: "4px", fontSize: "18px", fontWeight: "bold", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "12px", transition: "background 200ms" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.7)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                Play
              </button>
              <button className="icon-btn-circle outlined" aria-label="Add to My List" style={{ width: "48px", height: "48px", background: "rgba(42,42,42,0.8)", color: "white", border: "2px solid rgba(255,255,255,0.4)" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
              </button>
              <button className="icon-btn-circle outlined" aria-label="Like" style={{ width: "48px", height: "48px", background: "rgba(42,42,42,0.8)", color: "white", border: "2px solid rgba(255,255,255,0.4)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" /></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div style={{ padding: "0 48px 48px 48px", display: "flex", gap: "48px", flexWrap: "wrap" }}>

          {/* Left Column (Overview & Meta) */}
          <div style={{ flex: "2 1 320px", minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "16px", marginBottom: "20px", fontWeight: "bold", flexWrap: "wrap" }}>
              <span style={{ color: "#46D369" }}>{matchPercent}% Match</span>
              <span style={{ color: "#B3B3B3", fontWeight: "normal" }}>{year}</span>
              <span style={{ border: "1px solid rgba(255,255,255,0.3)", padding: "0 6px", color: "#E5E5E5", borderRadius: "3px", fontSize: "12px", fontWeight: "normal" }}>HD</span>
              <span style={{ color: "#E5E5E5", fontWeight: "normal" }}>{duration}</span>
            </div>

            <p style={{ color: "white", fontSize: "16px", lineHeight: 1.7, marginBottom: "32px", fontWeight: "normal" }}>
              {item.overview || "No overview available for this title. Explore the cinematic world of StreamVault and dive into endless entertainment."}
            </p>
          </div>

          {/* Right Column (Cast, Genres, Moods) */}
          <div style={{ flex: "1 1 200px", fontSize: "14px", lineHeight: 1.8 }}>
            <div style={{ marginBottom: "16px" }}>
              <span style={{ color: "#737373" }}>Cast: </span>
              <span style={{ color: "white" }}>{cast.join(", ")}</span>
            </div>
            <div style={{ marginBottom: "16px" }}>
              <span style={{ color: "#737373" }}>Genres: </span>
              <span style={{ color: "white" }}>{genres.join(", ") || "Drama"}</span>
            </div>
            <div>
              <span style={{ color: "#737373" }}>This {isTV ? "show" : "movie"} is: </span>
              <span style={{ color: "white" }}>{moods.join(", ")}</span>
            </div>
          </div>
        </div>

        {/* Similar Titles Section */}
        {similarTitles.length > 0 && (
          <div style={{ padding: "0 48px 48px 48px" }}>
            <h3 style={{ color: "white", fontSize: "24px", marginBottom: "24px", fontWeight: "bold" }}>More Like This</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
              {similarTitles.map((sim) => (
                <div
                  key={sim.id}
                  style={{ background: "#2F2F2F", borderRadius: "4px", overflow: "hidden", cursor: "pointer", transition: "transform 200ms, box-shadow 200ms" }}
                  onClick={() => router.push("/watch")}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.03)";
                    e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.6)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{ width: "100%", aspectRatio: "16/9", background: "#444", position: "relative" }}>
                    <img
                      src={getImageUrl(sim.backdrop_path || sim.poster_path, "w500")}
                      alt={sim.title || sim.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div style={{ position: "absolute", top: "8px", right: "8px", color: "white", fontWeight: "bold", fontSize: "12px", background: "rgba(0,0,0,0.6)", padding: "2px 8px", borderRadius: "3px" }}>
                      {sim.media_type === "tv" ? "TV" : `${(sim.id % 2) + 1}h ${(sim.id % 45) + 15}m`}
                    </div>
                  </div>
                  <div style={{ padding: "16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <span style={{ color: "#46D369", fontWeight: "bold", fontSize: "13px" }}>{Math.round(sim.vote_average * 10)}% Match</span>
                      <button className="icon-btn-circle outlined" style={{ width: "28px", height: "28px", border: "1.5px solid rgba(255,255,255,0.4)", color: "white", flexShrink: 0 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                      </button>
                    </div>
                    <h4 style={{ color: "white", fontSize: "14px", fontWeight: 600, margin: "0 0 6px 0" }}>{sim.title || sim.name}</h4>
                    <p style={{ color: "#B3B3B3", fontSize: "13px", margin: 0, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", lineHeight: 1.5 }}>
                      {sim.overview}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
