"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getTopRatedMovies, getImageUrl, Movie } from "@/lib/tmdb";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MyListPage() {
  const [sort, setSort] = useState("Date Added");
  const [list, setList] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const pills = ["Date Added", "Title", "Genre", "Rating"];
  const router = useRouter();

  useEffect(() => {
    async function fetchMyList() {
      try {
        const data = await getTopRatedMovies();
        setList(data.slice(0, 8));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchMyList();
  }, []);

  return (
    <div className="min-h-screen bg-[#141414] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-[68px]">
        <div className="px-[60px] pt-10 pb-6">
          <h1 className="text-white text-[40px] font-bold mb-6">My List</h1>
          <div className="flex gap-3 items-center flex-wrap">
            <span className="text-[#737373] text-sm mr-2">Sort by:</span>
            {pills.map((p) => (
              <button
                key={p}
                onClick={() => setSort(p)}
                className="transition-all text-white text-sm px-4 py-2 rounded-full cursor-pointer border"
                style={{
                  background: sort === p ? "#E50914" : "transparent",
                  borderColor: sort === p ? "#E50914" : "#737373",
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="px-[60px] grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ width: "100%", aspectRatio: "2/3", borderRadius: "4px" }} />
            ))}
          </div>
        ) : list.length > 0 ? (
          <div className="px-[60px] pb-10 grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))" }}>
            {list.map((item) => (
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
        ) : (
          <div className="text-center mt-24 pb-10">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#737373" strokeWidth="1" className="mx-auto mb-6">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              <rect x="3" y="3" width="18" height="18" rx="2" />
            </svg>
            <h2 className="text-white text-2xl mb-4">Your list is empty</h2>
            <p className="text-[#737373] text-base mb-8">
              Add shows and movies to your list so you can easily find them later.
            </p>
            <Link
              href="/browse"
              className="bg-[#E50914] text-white px-8 py-3 rounded font-bold text-base hover:bg-[#b81d24] transition-colors"
            >
              Browse Content
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
