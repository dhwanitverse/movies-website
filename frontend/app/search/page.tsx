"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { searchMovies, getImageUrl, Movie } from "@/lib/tmdb";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState(["Stranger Things", "Action", "Comedy"]);
  const genres = [
    "Action", "Anime", "Children & Family", "Classic", "Comedies",
    "Documentaries", "Dramas", "Horror", "Romantic", "Sci-Fi", "Thrillers",
  ];
  const router = useRouter();

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchMovies(query);
        setResults(data.filter((m) => m.backdrop_path || m.poster_path));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <div className="min-h-screen bg-[#141414] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-[68px]">
        {/* Search input */}
        <div className="relative">
          <div className="absolute left-[60px] top-1/2 -translate-y-1/2 text-[#737373]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Movies, shows, and more"
            className="w-full border-b border-[#737373] bg-transparent text-white text-2xl outline-none transition-colors focus:border-[#e5e5e5]"
            style={{ padding: "16px 60px 16px 96px" }}
          />
        </div>

        <div style={{ padding: "40px 60px" }}>
          {!query ? (
            <div>
              {/* Recent Searches */}
              <h2 className="text-[#737373] text-xl mb-5 font-normal">Recent Searches</h2>
              <div className="flex gap-3 flex-wrap mb-10">
                {recent.map((r) => (
                  <div
                    key={r}
                    className="flex items-center gap-2 border border-[#737373] text-white px-4 py-2 rounded-full text-sm cursor-pointer hover:border-white transition-colors"
                    onClick={() => setQuery(r)}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#737373" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    <span>{r}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); setRecent(recent.filter((x) => x !== r)); }}
                      className="text-[#737373] hover:text-white transition-colors bg-transparent border-none cursor-pointer ml-1"
                      aria-label={`Remove ${r}`}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              {/* Browse by Genre */}
              <h2 className="text-[#737373] text-xl mb-5 font-normal">Browse by Genre</h2>
              <div className="flex gap-3 flex-wrap">
                {genres.map((g) => (
                  <button
                    key={g}
                    onClick={() => setQuery(g)}
                    className="bg-[#333] border-none text-white px-5 py-2.5 rounded-full text-sm cursor-pointer transition-all hover:bg-[#E50914] hover:scale-105"
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          ) : loading ? (
            <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ width: "100%", aspectRatio: "16/9", borderRadius: "4px" }} />
              ))}
            </div>
          ) : results.length > 0 ? (
            <div>
              <h2 className="text-white text-[22px] mb-6 font-normal">
                Results for &ldquo;{query}&rdquo;
              </h2>
              <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))" }}>
                {results.map((item) => (
                  <div
                    onClick={() => router.push("/watch")}
                    key={item.id}
                    className="group relative overflow-hidden rounded cursor-pointer transition-transform hover:scale-105 hover:z-10"
                    style={{ width: "100%", aspectRatio: "2/3", background: "#222" }}
                  >
                    <img
                      src={getImageUrl(item.poster_path, "w500")}
                      alt={item.title || item.name || ""}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-4">
                      <p className="text-white text-sm font-bold m-0">{item.title || item.name}</p>
                      <p className="text-[#46D369] text-xs font-semibold mt-1">
                        {Math.round(item.vote_average * 10)}% Match
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center mt-24">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#737373" strokeWidth="1.5" className="mx-auto mb-6">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <p className="text-[#e5e5e5] text-lg mb-6">
                No matches found for &ldquo;{query}&rdquo;
              </p>
              <ul className="text-[#737373] text-sm list-none p-0 space-y-2">
                <li>Try different keywords</li>
                <li>Looking for a movie or TV show?</li>
                <li>Try using a movie, TV show title, an actor or director</li>
              </ul>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
