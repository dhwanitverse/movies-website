"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function WatchPage() {
  const [controlsVisible, setControlsVisible] = useState(true);
  const [progress, setProgress] = useState(30);
  const [hoveredProgress, setHoveredProgress] = useState<number | null>(null);
  const [showSkipIntro, setShowSkipIntro] = useState(true);
  const [showNextEpisode, setShowNextEpisode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const timeoutRef = useRef<any>(null);

  const handleMouseMove = () => {
    setControlsVisible(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setControlsVisible(false);
    }, 3000);
  };

  useEffect(() => {
    handleMouseMove();
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div 
      style={{ width: "100vw", height: "100vh", background: "#000000", overflow: "hidden", position: "relative" }}
      onMouseMove={handleMouseMove}
    >
      <video 
        src="https://www.w3schools.com/html/mov_bbb.mp4" 
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
        autoPlay loop muted
      />

      <Link href="/browse" style={{ position: "absolute", top: "40px", left: "60px", color: "white", zIndex: 50, opacity: controlsVisible ? 1 : 0, transition: "opacity 300ms" }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      </Link>

      {/* Skip Intro */}
      {showSkipIntro && (
        <button 
          style={{ position: "absolute", bottom: "120px", right: "60px", background: "rgba(0,0,0,0.7)", border: "2px solid white", color: "white", fontSize: "16px", fontWeight: "bold", padding: "12px 24px", borderRadius: "4px", transition: "all 200ms", cursor: "pointer", opacity: controlsVisible ? 1 : 0 }}
          onMouseEnter={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "#141414"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,0,0,0.7)"; e.currentTarget.style.color = "white"; }}
          onClick={() => setShowSkipIntro(false)}
        >
          Skip Intro
        </button>
      )}

      {/* Next Episode Overlay */}
      {showNextEpisode && (
        <div style={{ position: "absolute", top: "50%", right: "60px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.7)", borderRadius: "4px", padding: "24px", width: "280px", color: "white" }}>
          <img src="https://picsum.photos/seed/ep2/280/150" alt="Next Episode" style={{ width: "100%", borderRadius: "4px", marginBottom: "16px" }} />
          <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "8px" }}>S1:E2 "The Next Step"</h3>
          <p style={{ color: "#B3B3B3", fontSize: "14px", marginBottom: "16px" }}>Playing in 10 seconds...</p>
          <button style={{ width: "100%", background: "white", color: "#141414", padding: "12px", borderRadius: "4px", fontWeight: "bold", marginBottom: "12px", cursor: "pointer" }}>Play Now</button>
          <button onClick={() => setShowNextEpisode(false)} style={{ width: "100%", background: "transparent", border: "1px solid #737373", color: "#B3B3B3", padding: "12px", borderRadius: "4px", cursor: "pointer" }}>Cancel</button>
        </div>
      )}

      {/* Episode Sidebar */}
      <div style={{ position: "fixed", top: 0, right: 0, width: "340px", height: "100vh", background: "rgba(20,20,20,0.97)", borderLeft: "1px solid #333333", transform: sidebarOpen ? "translateX(0)" : "translateX(100%)", transition: "transform 300ms ease", zIndex: 100, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "24px", borderBottom: "1px solid #333333", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ color: "white", fontSize: "20px", fontWeight: "bold" }}>Episodes</h2>
          <button onClick={() => setSidebarOpen(false)} style={{ color: "white", background: "transparent", border: "none", cursor: "pointer" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div style={{ padding: "16px 24px" }}>
          <select style={{ background: "#333", color: "white", width: "100%", padding: "12px", borderRadius: "4px", border: "none", outline: "none" }}>
            <option>Season 1</option>
            <option>Season 2</option>
          </select>
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          {[1,2,3,4,5].map(ep => (
            <div key={ep} style={{ display: "flex", gap: "16px", padding: "16px 24px", cursor: "pointer", borderLeft: ep === 1 ? "4px solid #E50914" : "4px solid transparent", background: ep === 1 ? "rgba(255,255,255,0.05)" : "transparent" }} onMouseEnter={e => { if (ep !== 1) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }} onMouseLeave={e => { if (ep !== 1) e.currentTarget.style.background = "transparent"; }}>
              <span style={{ color: ep === 1 ? "white" : "#B3B3B3", fontSize: "24px" }}>{ep}</span>
              <img src={`https://picsum.photos/seed/ep${ep}/120/70`} style={{ width: "120px", height: "70px", borderRadius: "4px", objectFit: "cover" }} />
              <div>
                <h4 style={{ color: "white", fontSize: "14px", fontWeight: "bold" }}>Episode {ep}</h4>
                <p style={{ color: "#B3B3B3", fontSize: "12px" }}>45m</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls Overlay */}
      <div 
        style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)", padding: "0 60px 40px", opacity: controlsVisible && !sidebarOpen ? 1 : 0, transition: "opacity 300ms", pointerEvents: controlsVisible && !sidebarOpen ? "auto" : "none" }}
      >
        {/* Seek bar */}
        <div 
          className="seek-wrap"
          style={{ width: "100%", height: "24px", display: "flex", alignItems: "center", cursor: "pointer", position: "relative" }}
          onMouseMove={e => {
            const rect = e.currentTarget.getBoundingClientRect();
            setHoveredProgress(((e.clientX - rect.left) / rect.width) * 100);
          }}
          onMouseLeave={() => setHoveredProgress(null)}
          onClick={e => {
            const rect = e.currentTarget.getBoundingClientRect();
            setProgress(((e.clientX - rect.left) / rect.width) * 100);
          }}
        >
          <div style={{ width: "100%", height: hoveredProgress !== null ? "6px" : "4px", background: "rgba(255,255,255,0.3)", borderRadius: "2px", position: "relative", transition: "height 100ms" }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${progress}%`, background: "#E50914", borderRadius: "2px" }} />
            {hoveredProgress !== null && (
              <div style={{ position: "absolute", left: `${hoveredProgress}%`, top: 0, bottom: 0, width: "1px", background: "rgba(255,255,255,0.5)" }} />
            )}
            <div style={{ position: "absolute", left: `${progress}%`, top: "50%", transform: "translate(-50%, -50%)", width: "16px", height: "16px", background: "white", borderRadius: "50%", opacity: hoveredProgress !== null ? 1 : 0, transition: "opacity 100ms" }} />
          </div>
          {hoveredProgress !== null && (
            <div style={{ position: "absolute", left: `${hoveredProgress}%`, bottom: "24px", transform: "translateX(-50%)", background: "black", color: "white", padding: "4px 8px", borderRadius: "4px", fontSize: "14px" }}>
              {Math.floor(hoveredProgress * 0.45)}:00
            </div>
          )}
        </div>

        {/* Bottom row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
          <div style={{ color: "white", fontSize: "16px", width: "100px" }}>12:34 / 45:00</div>
          
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <button style={{ color: "white", background: "transparent", border: "none", cursor: "pointer" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg></button>
            <button style={{ color: "white", background: "transparent", border: "none", cursor: "pointer" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><text x="10" y="16" fontSize="10" fill="currentColor">10</text></svg></button>
            <button style={{ width: "48px", height: "48px", background: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "black", border: "none", cursor: "pointer" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            </button>
            <button style={{ color: "white", background: "transparent", border: "none", cursor: "pointer" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><text x="10" y="16" fontSize="10" fill="currentColor">10</text></svg></button>
            <button style={{ color: "white", background: "transparent", border: "none", cursor: "pointer" }} onClick={() => setShowNextEpisode(true)}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg></button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "24px", width: "100px", justifyContent: "flex-end" }}>
            <button style={{ color: "white", background: "transparent", border: "none", cursor: "pointer" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></button>
            <button style={{ color: "white", background: "transparent", border: "none", cursor: "pointer" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></button>
            <button onClick={() => setSidebarOpen(true)} style={{ color: "white", background: "transparent", border: "none", cursor: "pointer" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg></button>
            <button style={{ color: "white", background: "transparent", border: "none", cursor: "pointer" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button>
          </div>
        </div>
      </div>
    </div>
  );
}
