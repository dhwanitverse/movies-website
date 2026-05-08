export type Profile = {
  id?: string;
  _id?: string;
  userId: string;
  name: string;
  avatar?: string;
  isKids: boolean;
  maturityRating: "all" | "teen" | "mature";
};

export type User = {
  id?: string;
  _id?: string;
  email: string;
  role: "user" | "admin";
  profiles: Profile[];
};

export type Category = {
  id?: string;
  _id?: string;
  name: string;
  slug: string;
};

export type Movie = {
  id?: string;
  _id?: string;
  title: string;
  description: string;
  type: "movie" | "show";
  releaseYear: number;
  rating: string;
  thumbnailUrl: string;
  posterUrl: string;
  bannerUrl?: string;
  trailerUrl?: string;
  videoUrl: string;
  duration?: number;
};

export type HistoryItem = {
  movie: Movie;
  progress: number;
  duration: number;
  completed: boolean;
};

