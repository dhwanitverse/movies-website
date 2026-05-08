"use client";

import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api } from "@/lib/api";

type AnalyticsData = {
  signups: Array<{ _id: string; count: number }>;
  topContent: Array<{ title: string; viewCount: number }>;
};

export default function AdminPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData>({ signups: [], topContent: [] });
  const [movies, setMovies] = useState<Array<{ _id: string; title: string; isPublished: boolean }>>([]);

  useEffect(() => {
    Promise.all([api.get("/admin/analytics"), api.get("/admin/movies")]).then(([a, m]) => {
      setAnalytics(a as AnalyticsData);
      setMovies((m as Array<{ _id: string; title: string; isPublished: boolean }>) ?? []);
    });
  }, []);

  return (
    <main className="min-h-screen bg-[#141414] text-white p-6">
      <div className="container-app space-y-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <section className="bg-[#1f1f1f] p-4 rounded">
          <h2 className="font-semibold mb-3">Signups (30 days)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.signups}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="_id" stroke="#aaa" />
                <YAxis stroke="#aaa" />
                <Tooltip />
                <Bar dataKey="count" fill="#E50914" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="bg-[#1f1f1f] p-4 rounded">
          <h2 className="font-semibold mb-3">Movies</h2>
          <div className="space-y-2">
            {movies.map((movie) => (
              <div key={movie._id} className="flex items-center justify-between bg-[#2b2b2b] rounded p-2">
                <span>{movie.title}</span>
                <span className={movie.isPublished ? "text-green-400" : "text-yellow-400"}>
                  {movie.isPublished ? "Published" : "Draft"}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

