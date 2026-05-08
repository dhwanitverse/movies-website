"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  getTrendingMovies,
  getTopRatedMovies,
  getActionMovies,
  getSciFiMovies,
  getHorrorMovies,
  getTvShows,
  getImageUrl,
  Movie,
} from "@/lib/tmdb";
import Navbar from "@/components/Navbar";
import MovieModal from "@/components/MovieModal";
import Footer from "@/components/Footer";

/* ── Hero Banner ─────────────────────────────────────────────── */
function HeroBanner({
  item,
  onMoreInfo,
}: {
  item: Movie | null;
  onMoreInfo: (m: Movie) => void;
}) {
  const router = useRouter();

  if (!item) return <div style={{ height: "80vh", background: "#141414" }} />;

  return (
    <div
      style={{
        height: "85vh",
        width: "100vw",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <img
        src={getImageUrl(item.backdrop_path, "original")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
        alt={item.title || item.name || "Hero"}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, #141414 0%, rgba(20,20,20,0.1) 50%, transparent 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, #141414 0%, rgba(20,20,20,0.9) 30%, transparent 100%)",
        }}
      />

      <div
        className="hero-content"
        style={{
          position: "absolute",
          bottom: "25%",
          left: "60px",
          zIndex: 10,
        }}
      >
        <h1
          className="font-bebas"
          style={{
            fontSize: "clamp(60px, 8vw, 100px)",
            color: "white",
            maxWidth: "700px",
            margin: 0,
            lineHeight: 1,
          }}
        >
          {item.title || item.name}
        </h1>
        <p
          style={{
            fontSize: "18px",
            color: "#fff",
            maxWidth: "600px",
            marginTop: "20px",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            lineHeight: 1.5,
          }}
        >
          {item.overview}
        </p>
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "32px",
            position: "relative",
            zIndex: 10,
          }}
        >
          <button
            onClick={() => router.push("/watch")}
            className="hero-btn primary"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "white",
              color: "black",
              padding: "12px 32px",
              borderRadius: "4px",
              fontSize: "18px",
              fontWeight: "bold",
              border: "none",
              cursor: "pointer",
              transition: "background 200ms",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.7)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "white")
            }
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Play
          </button>
          <button
            onClick={() => onMoreInfo(item)}
            className="hero-btn secondary"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "rgba(109, 109, 110, 0.7)",
              color: "white",
              padding: "12px 32px",
              borderRadius: "4px",
              fontSize: "18px",
              fontWeight: "bold",
              border: "none",
              cursor: "pointer",
              transition: "background 200ms",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(109, 109, 110, 0.4)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(109, 109, 110, 0.7)")
            }
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            More Info
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Movie Card ──────────────────────────────────────────────── */
function MovieCard({
  item,
  index,
  isTrending = false,
  isContinue = false,
  onMoreInfo,
}: {
  item: Movie;
  index: number;
  isTrending?: boolean;
  isContinue?: boolean;
  onMoreInfo: (m: Movie) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();

  const handleEnter = () => {
    hoverTimer.current = setTimeout(() => setHovered(true), 400);
  };
  const handleLeave = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setHovered(false);
  };

  // Stable random progress for "continue watching"
  const progressWidth = isContinue
    ? ((item.id * 17 + 37) % 60) + 20
    : 0;

  return (
    <div
      style={{
        width: isTrending ? "280px" : "180px",
        flexShrink: 0,
        position: "relative",
        cursor: "pointer",
        zIndex: hovered ? 100 : 1,
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => router.push("/watch")}
    >
      {/* BASE CARD */}
      <div
        className="movie-card-base"
        style={{ position: "relative", width: "100%", height: "100%" }}
      >
        {isTrending && (
          <span
            style={{
              position: "absolute",
              left: index === 9 ? "-25px" : "-10px",
              bottom: "-15px",
              fontSize: "220px",
              fontWeight: 900,
              color: "#000",
              WebkitTextStroke: "4px #e5e5e5",
              zIndex: 1,
              lineHeight: 0.75,
              letterSpacing: "-10px",
            }}
          >
            {index + 1}
          </span>
        )}

        <div
          className="card-img-wrap"
          style={{
            position: "relative",
            width: isTrending ? "50%" : "100%",
            marginLeft: isTrending ? "50%" : "0",
            aspectRatio: "2/3",
            overflow: "hidden",
            borderRadius: "4px",
            background: "#222",
            zIndex: 2,
            boxShadow: isTrending ? "-10px 0 20px rgba(0,0,0,0.5)" : "none",
          }}
        >
          <img
            src={getImageUrl(item.poster_path, "w500")}
            alt={item.title || item.name || "Movie"}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {isContinue && (
            <div
              className="watch-progress-bar"
              style={{
                width: `${progressWidth}%`,
                position: "absolute",
                bottom: 0,
                left: 0,
                height: "4px",
                background: "#E50914",
              }}
            />
          )}
        </div>
      </div>

      {/* PREMIUM HOVER CARD */}
      {hovered && (
        <div
          className="netflix-hover-card"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "340px",
            background: "#181818",
            borderRadius: "6px",
            boxShadow: "0 14px 40px rgba(0,0,0,0.9)",
            zIndex: 200,
            overflow: "hidden",
            animation: "hoverPop 300ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
            pointerEvents: "none",
          }}
        >
          <div style={{ width: "100%", aspectRatio: "16/9", position: "relative" }}>
            <img
              src={getImageUrl(item.backdrop_path || item.poster_path, "original")}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "50%",
                background: "linear-gradient(to top, #181818, transparent)",
              }}
            />
          </div>

          <div style={{ padding: "16px", pointerEvents: "auto" }}>
            <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
              <button
                onClick={(e) => { e.stopPropagation(); router.push("/watch"); }}
                className="icon-btn-circle filled hover-scale"
                aria-label="Play"
                style={{ width: "40px", height: "40px", background: "white", color: "black", border: "none", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
              </button>
              <button
                className="icon-btn-circle outlined hover-scale"
                aria-label="Add to list"
                onClick={(e) => e.stopPropagation()}
                style={{ width: "40px", height: "40px", background: "rgba(42,42,42,0.8)", color: "white", border: "2px solid rgba(255,255,255,0.4)", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
              </button>
              <button
                className="icon-btn-circle outlined hover-scale"
                aria-label="Like"
                onClick={(e) => e.stopPropagation()}
                style={{ width: "40px", height: "40px", background: "rgba(42,42,42,0.8)", color: "white", border: "2px solid rgba(255,255,255,0.4)", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" /></svg>
              </button>
              <div style={{ flex: 1 }} />
              <button
                className="icon-btn-circle outlined hover-scale"
                aria-label="More info"
                onClick={(e) => { e.stopPropagation(); onMoreInfo(item); }}
                style={{ width: "40px", height: "40px", background: "rgba(42,42,42,0.8)", color: "white", border: "2px solid rgba(255,255,255,0.4)", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
              </button>
            </div>

            <h4 style={{ color: "white", fontSize: "16px", fontWeight: "bold", margin: "0 0 8px 0" }}>
              {item.title || item.name}
            </h4>

            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", marginBottom: "8px", fontWeight: "bold" }}>
              <span style={{ color: "#46D369" }}>{Math.round(item.vote_average * 10)}% Match</span>
              <span style={{ color: "#B3B3B3", fontWeight: "normal" }}>
                {(item.release_date || item.first_air_date)?.substring(0, 4)}
              </span>
              <span style={{ border: "1px solid rgba(255,255,255,0.3)", padding: "0 6px", color: "#E5E5E5", borderRadius: "3px", fontSize: "10px" }}>HD</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Content Row ─────────────────────────────────────────────── */
function ContentRow({
  title,
  items,
  isTrending = false,
  isContinue = false,
  onMoreInfo,
}: {
  title: string;
  items: Movie[];
  isTrending?: boolean;
  isContinue?: boolean;
  onMoreInfo: (m: Movie) => void;
}) {
  const [offset, setOffset] = useState(0);
  const [hovered, setHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const slide = (dir: number) => {
    if (!containerRef.current) return;
    const w = containerRef.current.clientWidth - 120;
    const maxOffset = Math.max(0, items.length * 284 - w);
    let newOffset = offset + dir * w;
    if (newOffset < 0) newOffset = 0;
    if (newOffset > maxOffset) newOffset = maxOffset;
    setOffset(newOffset);
  };

  return (
    <div
      style={{
        marginBottom: "48px",
        position: "relative",
        zIndex: hovered ? 50 : 5,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <h2
        style={{
          fontSize: "20px",
          fontWeight: 600,
          color: "#E5E5E5",
          marginLeft: "60px",
          marginBottom: "12px",
          cursor: "pointer",
          letterSpacing: "0.05em",
        }}
      >
        {title}
      </h2>

      <div
        style={{ position: "relative", overflow: "visible", padding: "0 60px" }}
        ref={containerRef}
      >
        <div
          className="row-track"
          style={{
            transform: `translateX(-${offset}px)`,
            display: "flex",
            gap: "4px",
          }}
        >
          {items.map((item, i) => (
            <MovieCard
              key={item.id}
              item={item}
              index={i}
              isTrending={isTrending}
              isContinue={isContinue}
              onMoreInfo={onMoreInfo}
            />
          ))}
        </div>
      </div>

      {hovered && offset > 0 && (
        <button
          onClick={() => slide(-1)}
          aria-label="Scroll left"
          style={{
            position: "absolute",
            left: 0,
            top: "44px",
            bottom: 0,
            width: "60px",
            background: "linear-gradient(to right, rgba(20,20,20,0.9), transparent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            zIndex: 10,
            border: "none",
            cursor: "pointer",
          }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      )}
      {hovered && (
        <button
          onClick={() => slide(1)}
          aria-label="Scroll right"
          style={{
            position: "absolute",
            right: 0,
            top: "44px",
            bottom: 0,
            width: "60px",
            background: "linear-gradient(to left, rgba(20,20,20,0.9), transparent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            zIndex: 10,
            border: "none",
            cursor: "pointer",
          }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      )}
    </div>
  );
}

/* ── Main Browse Page ────────────────────────────────────────── */
export default function BrowsePage() {
  const [loading, setLoading] = useState(true);
  const [modalItem, setModalItem] = useState<Movie | null>(null);
  const [data, setData] = useState({
    trending: [] as Movie[],
    topRated: [] as Movie[],
    action: [] as Movie[],
    scifi: [] as Movie[],
    horror: [] as Movie[],
    tv: [] as Movie[],
  });

  useEffect(() => {
    async function fetchAll() {
      try {
        const [trending, topRated, action, scifi, horror, tv] =
          await Promise.all([
            getTrendingMovies(),
            getTopRatedMovies(),
            getActionMovies(),
            getSciFiMovies(),
            getHorrorMovies(),
            getTvShows(),
          ]);
        setData({ trending, topRated, action, scifi, horror, tv });
      } catch (err) {
        console.error("Failed to load TMDB data", err);
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  const heroMovie = data.trending[0] ?? null;

  if (loading) return null; // loading.tsx will handle the skeleton

  return (
    <div
      style={{
        background: "#141414",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <Navbar />
      <HeroBanner item={heroMovie} onMoreInfo={setModalItem} />

      <div
        style={{
          marginTop: "-120px",
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          gap: "3vw",
          paddingBottom: "40px",
        }}
      >
        {data.trending.length > 0 && (
          <ContentRow
            title="Top 10 in your country Today"
            items={data.trending}
            isTrending
            onMoreInfo={setModalItem}
          />
        )}
        {data.tv.length > 0 && (
          <ContentRow
            title="Continue Watching for You"
            items={data.tv.slice(0, 5)}
            isContinue
            onMoreInfo={setModalItem}
          />
        )}
        {data.topRated.length > 0 && (
          <ContentRow
            title="Popular on StreamVault"
            items={data.topRated}
            onMoreInfo={setModalItem}
          />
        )}
        {data.action.length > 0 && (
          <ContentRow
            title="Action Movies"
            items={data.action}
            onMoreInfo={setModalItem}
          />
        )}
        {data.scifi.length > 0 && (
          <ContentRow
            title="Sci-Fi & Fantasy"
            items={data.scifi}
            onMoreInfo={setModalItem}
          />
        )}
        {data.horror.length > 0 && (
          <ContentRow
            title="Horror Movies"
            items={data.horror}
            onMoreInfo={setModalItem}
          />
        )}
      </div>

      <Footer />
      <MovieModal item={modalItem} onClose={() => setModalItem(null)} />
    </div>
  );
}
