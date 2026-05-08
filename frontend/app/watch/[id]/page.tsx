"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import type { Movie } from "@/lib/types";

export default function WatchPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [src, setSrc] = useState("");
  const [profileId, setProfileId] = useState("");

  useEffect(() => {
    const active = localStorage.getItem("activeProfileId");
    if (!active) {
      router.replace("/profiles");
      return;
    }
    setProfileId(active);

    Promise.all([api.get(`/movies/${id}`), api.get(`/movies/${id}/stream-url`), api.get("/history", active)])
      .then(([movieRes, streamRes, historyRes]) => {
        setMovie(movieRes);
        setSrc(streamRes.src ?? streamRes.videoUrl ?? "");

        const existing = (historyRes ?? []).find((item: { movie: { id?: string; _id?: string } }) => {
          const movieId = item.movie.id ?? item.movie._id;
          return movieId === id;
        });
        if (existing && videoRef.current) {
          videoRef.current.currentTime = Number(existing.progress ?? 0);
        }
      })
      .catch(() => router.replace("/login"));
  }, [id]);

  useEffect(() => {
    if (!profileId) return;
    const timer = setInterval(() => {
      const v = videoRef.current;
      if (!v || v.paused || !v.currentTime) return;
      void api.patch(
        `/history/${id}`,
        { progress: Math.floor(v.currentTime), duration: Math.floor(v.duration || movie?.duration || 0) },
        profileId
      );
    }, 10000);
    return () => clearInterval(timer);
  }, [profileId, id, movie?.duration]);

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container-app py-5">
        <div className="flex items-center justify-between mb-4">
          <Link href="/browse" className="text-sm text-[#b3b3b3] hover:text-white">
            ← Back to Browse
          </Link>
          <Link href="/my-list" className="text-sm text-[#b3b3b3] hover:text-white">
            My List
          </Link>
        </div>
        <h1 className="text-2xl font-bold mb-4">{movie?.title ?? "Loading..."}</h1>
        <div className="rounded overflow-hidden border border-white/10 bg-black">
          <video ref={videoRef} src={src} controls className="w-full h-auto" preload="metadata" />
        </div>
        {movie ? <p className="mt-4 text-[#b3b3b3]">{movie.description}</p> : null}
      </div>
    </main>
  );
}

