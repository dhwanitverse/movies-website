"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStorage = createStorage;
exports.seedIfEmpty = seedIfEmpty;
exports.getUserById = getUserById;
const bcrypt_1 = __importDefault(require("bcrypt"));
function now() {
    return Date.now();
}
function uid(prefix) {
    return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}
function defaultVideo() {
    // Playable MP4 without needing YouTube. Replace later with Cloudinary/S3 signed URLs.
    return "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
}
function createStorage() {
    return {
        users: new Map(),
        usersByEmail: new Map(),
        categories: new Map(),
        categoriesBySlug: new Map(),
        movies: new Map(),
        moviesBySlug: new Map(),
        history: new Map(),
        watchlist: new Map(),
    };
}
async function seedIfEmpty(state) {
    if (state.users.size > 0)
        return;
    const categories = [
        { name: "Action", slug: "action", order: 1 },
        { name: "Comedy", slug: "comedy", order: 2 },
        { name: "Drama", slug: "drama", order: 3 },
        { name: "Sci-Fi", slug: "sci-fi", order: 4 },
    ];
    for (const c of categories) {
        const id = uid("cat");
        const cat = {
            id,
            name: c.name,
            slug: c.slug,
            description: `${c.name} titles`,
            order: c.order,
            isActive: true,
        };
        state.categories.set(id, cat);
        state.categoriesBySlug.set(cat.slug, cat.id);
    }
    const catIds = [...state.categories.values()].reduce((acc, c) => {
        acc[c.slug] = c.id;
        return acc;
    }, {});
    const sciFiId = catIds["sci-fi"];
    const mdn = defaultVideo();
    const makeMovie = (m) => {
        const id = uid("mov");
        const thumbnailUrl = "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=640&q=60";
        return {
            id,
            title: m.title,
            slug: m.slug,
            description: m.description,
            type: m.type,
            genres: m.genres ?? [catIds.action],
            cast: m.cast ?? [{ name: "Demo Actor", role: "Lead" }],
            director: m.director ?? "Demo Director",
            releaseYear: m.releaseYear,
            duration: m.duration ?? 118,
            rating: m.rating,
            thumbnailUrl,
            posterUrl: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=320&q=60",
            bannerUrl: m.bannerUrl,
            trailerUrl: m.trailerUrl ?? mdn,
            videoUrl: m.videoUrl ?? mdn,
            viewCount: m.viewCount ?? Math.floor(Math.random() * 10000),
            featured: m.featured ?? false,
            featuredOrder: m.featuredOrder,
            isPublished: true,
            language: m.language ?? "en",
            country: m.country ?? "US",
            imdbRating: m.imdbRating,
        };
    };
    const movies = [
        makeMovie({
            title: "Midnight Runner",
            slug: "midnight-runner",
            description: "A high-speed chase across a neon city.",
            type: "movie",
            genres: [catIds.action, sciFiId],
            releaseYear: 2023,
            rating: "PG-13",
            featured: true,
            featuredOrder: 1,
        }),
        makeMovie({
            title: "Laugh Track",
            slug: "laugh-track",
            description: "A stand-up comic discovers an unexpected audience.",
            type: "movie",
            genres: [catIds.comedy],
            releaseYear: 2021,
            rating: "PG",
            featured: true,
            featuredOrder: 2,
        }),
        makeMovie({
            title: "Starlight Crew",
            slug: "starlight-crew",
            description: "A ragtag team pilots through the unknown.",
            type: "show",
            genres: [sciFiId],
            releaseYear: 2024,
            rating: "TV-MA",
            featured: true,
            featuredOrder: 3,
        }),
        makeMovie({
            title: "Paper Hearts",
            slug: "paper-hearts",
            description: "Letters that change the course of two strangers.",
            type: "movie",
            genres: [catIds.drama],
            releaseYear: 2020,
            rating: "PG-13",
        }),
        makeMovie({
            title: "Circuit Breakers",
            slug: "circuit-breakers",
            description: "When systems fail, a crew must improvise.",
            type: "movie",
            genres: [catIds.action],
            releaseYear: 2022,
            rating: "R",
        }),
        makeMovie({
            title: "The Family Dinner",
            slug: "the-family-dinner",
            description: "Big emotions served at the table every night.",
            type: "show",
            genres: [catIds.drama],
            releaseYear: 2019,
            rating: "PG",
        }),
        makeMovie({
            title: "Astral Comedy",
            slug: "astral-comedy",
            description: "Cosmic jokes for the curious minds.",
            type: "movie",
            genres: [catIds.comedy, sciFiId],
            releaseYear: 2022,
            rating: "PG",
        }),
        makeMovie({
            title: "Iron Silence",
            slug: "iron-silence",
            description: "A thriller where every secret has a cost.",
            type: "movie",
            genres: [catIds.action, catIds.drama],
            releaseYear: 2024,
            rating: "R",
        }),
        makeMovie({
            title: "Laughing at Storms",
            slug: "laughing-at-storms",
            description: "A city learns to laugh through chaos.",
            type: "movie",
            genres: [catIds.comedy],
            releaseYear: 2018,
            rating: "PG",
        }),
        makeMovie({
            title: "Deep Space Letters",
            slug: "deep-space-letters",
            description: "A mission sends messages back in time.",
            type: "show",
            genres: [sciFiId],
            releaseYear: 2021,
            rating: "TV-MA",
        }),
        makeMovie({
            title: "Rooftop Revelations",
            slug: "rooftop-revelations",
            description: "A mystery unfolds above the city streets.",
            type: "movie",
            genres: [catIds.drama, catIds.action],
            releaseYear: 2023,
            rating: "PG-13",
        }),
        makeMovie({
            title: "Kite Runner Returns",
            slug: "kite-runner-returns",
            description: "A sequel built on courage and second chances.",
            type: "movie",
            genres: [catIds.action, catIds.drama],
            releaseYear: 2020,
            rating: "PG",
        }),
    ];
    for (const mv of movies) {
        state.movies.set(mv.id, mv);
        state.moviesBySlug.set(mv.slug, mv.id);
    }
    const createUser = async (email, password, role) => {
        const id = uid("usr");
        const passwordHash = await bcrypt_1.default.hash(password, 12);
        const user = {
            id,
            email: email.toLowerCase(),
            passwordHash,
            role,
            isActive: true,
            refreshTokenHash: undefined,
            createdAt: now(),
            updatedAt: now(),
            profiles: [],
        };
        const profile = {
            id: uid("pro"),
            userId: user.id,
            name: role === "admin" ? "Admin" : "Default",
            avatar: undefined,
            isKids: false,
            pinHash: undefined,
            language: "en",
            maturityRating: "all",
            createdAt: now(),
        };
        user.profiles.push(profile);
        state.users.set(id, user);
        state.usersByEmail.set(user.email, id);
    };
    await createUser("admin@demo.com", "admin1234", "admin");
    await createUser("user@demo.com", "user1234", "user");
}
function getUserById(state, userId) {
    const u = state.users.get(userId);
    if (!u)
        return null;
    return u;
}
