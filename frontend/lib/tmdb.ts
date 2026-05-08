export interface Movie {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  media_type?: string;
  genre_ids: number[];
  popularity: number;
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  vote_count: number;
}

/* ── Genre ID → Name mapping (TMDB standard) ──────────────────────────────── */
export const GENRE_MAP: Record<number, string> = {
  28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy",
  80: "Crime", 99: "Documentary", 18: "Drama", 10751: "Family",
  14: "Fantasy", 36: "History", 27: "Horror", 10402: "Music",
  9648: "Mystery", 10749: "Romance", 878: "Sci-Fi", 10770: "TV Movie",
  53: "Thriller", 10752: "War", 37: "Western",
  10759: "Action & Adventure", 10762: "Kids", 10763: "News",
  10764: "Reality", 10765: "Sci-Fi & Fantasy", 10766: "Soap",
  10767: "Talk", 10768: "War & Politics",
};

export function getGenreNames(ids: number[]): string[] {
  return ids.map((id) => GENRE_MAP[id]).filter(Boolean);
}

/* ── Mood/vibe tags based on genres ────────────────────────────────────────── */
export function getMoodTags(ids: number[]): string[] {
  const moods: string[] = [];
  if (ids.some((id) => [28, 10759].includes(id))) moods.push("Exciting");
  if (ids.some((id) => [53, 9648].includes(id))) moods.push("Suspenseful");
  if (ids.some((id) => [35].includes(id))) moods.push("Witty");
  if (ids.some((id) => [18, 36].includes(id))) moods.push("Emotional");
  if (ids.some((id) => [27].includes(id))) moods.push("Dark");
  if (ids.some((id) => [878, 10765].includes(id))) moods.push("Mind-Bending");
  if (ids.some((id) => [12, 14].includes(id))) moods.push("Adventurous");
  if (ids.some((id) => [80].includes(id))) moods.push("Gritty");
  if (ids.some((id) => [10749].includes(id))) moods.push("Romantic");
  return moods.length > 0 ? moods.slice(0, 3) : ["Compelling", "Binge-worthy"];
}

/* ── Cast data for popular titles (mock) ───────────────────────────────────── */
const CAST_MAP: Record<number, string[]> = {
  1001: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder"],
  1002: ["Pedro Pascal", "Bella Ramsey", "Anna Torv"],
  1003: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
  1004: ["Emilia Clarke", "Kit Harington", "Peter Dinklage"],
  1005: ["Pedro Pascal", "Katee Sackhoff", "Carl Weathers"],
  1006: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
  1007: ["Miley Cyrus", "Anthony Mackie", "Yahya Abdul-Mateen II"],
  1008: ["Wagner Moura", "Boyd Holbrook", "Pedro Pascal"],
  1009: ["Kevin Spacey", "Robin Wright", "Michael Kelly"],
  1010: ["Cillian Murphy", "Helen McCrory", "Paul Anderson"],
  1011: ["Jason Bateman", "Laura Linney", "Julia Garner"],
  1012: ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-jun"],
  1013: ["Jared Harris", "Stellan Skarsgård", "Emily Watson"],
  1014: ["Jeremy Strong", "Sarah Snook", "Kieran Culkin"],
  1015: ["Evan Rachel Wood", "Thandiwe Newton", "Jeffrey Wright"],
  2001: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
  2002: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
  2003: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
  2004: ["Robert Downey Jr.", "Chris Evans", "Scarlett Johansson"],
  2005: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
  2006: ["Timothée Chalamet", "Rebecca Ferguson", "Zendaya"],
  2007: ["Keanu Reeves", "Michael Nyqvist", "Alfie Allen"],
  2008: ["Michelle Yeoh", "Stephanie Hsu", "Ke Huy Quan"],
  2009: ["Tom Cruise", "Miles Teller", "Jennifer Connelly"],
  2010: ["Song Kang-ho", "Choi Woo-shik", "Park So-dam"],
  2011: ["Daniel Craig", "Rami Malek", "Léa Seydoux"],
  2012: ["Tom Holland", "Zendaya", "Benedict Cumberbatch"],
  2013: ["Robert Pattinson", "Zoë Kravitz", "Paul Dano"],
  2014: ["Ryan Gosling", "Harrison Ford", "Ana de Armas"],
  2015: ["Chris Pratt", "Zoe Saldana", "Dave Bautista"],
};

export function getCast(movieId: number): string[] {
  return CAST_MAP[movieId] ?? ["Cast information unavailable"];
}

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

// ── Rich mock fallback data – movies + TV shows ───────────────────────────────
export const MOCK_FALLBACK_DATA: Movie[] = [
  // ── TV SHOWS ──────────────────────────────────────────────────────────────
  {
    id: 1001, name: "Stranger Things", media_type: "tv",
    overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/595/1489169.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/204/510102.jpg",
    genre_ids: [18, 10765], popularity: 980, vote_average: 8.7, vote_count: 12000, first_air_date: "2016-07-15",
  },
  {
    id: 1002, name: "The Last of Us", media_type: "tv",
    overview: "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl who may be humanity's last hope.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/563/1409008.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/451/1128834.jpg",
    genre_ids: [18, 10759], popularity: 1100, vote_average: 8.5, vote_count: 9500, first_air_date: "2023-01-15",
  },
  {
    id: 1003, name: "Breaking Bad", media_type: "tv",
    overview: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/405/1012744.jpg",
    genre_ids: [80, 18], popularity: 1050, vote_average: 9.5, vote_count: 20000, first_air_date: "2008-01-20",
  },
  {
    id: 1004, name: "Game of Thrones", media_type: "tv",
    overview: "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/498/1245274.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/478/1195076.jpg",
    genre_ids: [10765, 18, 10759], popularity: 1200, vote_average: 9.2, vote_count: 25000, first_air_date: "2011-04-17",
  },
  {
    id: 1005, name: "The Mandalorian", media_type: "tv",
    overview: "After the stories of Jango and Boba Fett, another warrior emerges in the Star Wars universe. The Mandalorian is a lone bounty hunter navigating the outer reaches of the galaxy.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/501/1253498.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/285/713639.jpg",
    genre_ids: [10765, 37, 28], popularity: 900, vote_average: 8.6, vote_count: 11000, first_air_date: "2019-11-12",
  },
  {
    id: 1006, name: "The Witcher", media_type: "tv",
    overview: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/594/1486674.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/466/1167095.jpg",
    genre_ids: [10765, 18, 10759], popularity: 850, vote_average: 8.1, vote_count: 8000, first_air_date: "2019-12-20",
  },
  {
    id: 1007, name: "Black Mirror", media_type: "tv",
    overview: "An anthology series exploring a twisted, high-tech multiverse where humanity's greatest innovations and darkest instincts collide.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/564/1411764.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/403/1008357.jpg",
    genre_ids: [18, 10765, 9648], popularity: 780, vote_average: 8.3, vote_count: 7500, first_air_date: "2011-12-04",
  },
  {
    id: 1008, name: "Narcos", media_type: "tv",
    overview: "A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar, as well as the many other drug kingpins who plagued the country through the years.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/498/1246087.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/73/182783.jpg",
    genre_ids: [80, 18], popularity: 720, vote_average: 8.8, vote_count: 9000, first_air_date: "2015-08-28",
  },
  {
    id: 1009, name: "House of Cards", media_type: "tv",
    overview: "A Congressman works with his equally conniving wife to exact revenge on the people who betrayed him.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/42/106163.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/23/58694.jpg",
    genre_ids: [18, 9648], popularity: 600, vote_average: 8.7, vote_count: 8000, first_air_date: "2013-02-01",
  },
  {
    id: 1010, name: "Peaky Blinders", media_type: "tv",
    overview: "A gangster family epic set in 1919 Birmingham, England; centered on a gang who sew razor blades in the peaks of their caps, and their fierce boss Tommy Shelby.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/478/1194701.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/404/1011007.jpg",
    genre_ids: [80, 18], popularity: 870, vote_average: 9.0, vote_count: 14000, first_air_date: "2013-09-12",
  },
  {
    id: 1011, name: "Ozark", media_type: "tv",
    overview: "A financial adviser drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/422/1055219.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/293/732661.jpg",
    genre_ids: [80, 18, 9648], popularity: 820, vote_average: 8.8, vote_count: 10000, first_air_date: "2017-07-21",
  },
  {
    id: 1012, name: "Squid Game", media_type: "tv",
    overview: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits — with deadly high stakes.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/463/1158234.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/463/1158233.jpg",
    genre_ids: [18, 9648, 28], popularity: 1400, vote_average: 8.0, vote_count: 22000, first_air_date: "2021-09-17",
  },
  {
    id: 1013, name: "Chernobyl", media_type: "tv",
    overview: "In April 1986, an explosion at the Chernobyl nuclear power plant in the USSR becomes one of the world's worst man-made catastrophes.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/328/820396.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/328/820393.jpg",
    genre_ids: [18], popularity: 710, vote_average: 9.4, vote_count: 16000, first_air_date: "2019-05-06",
  },
  {
    id: 1014, name: "Succession", media_type: "tv",
    overview: "The Roy family is known for controlling the biggest media and entertainment company in the world. However, their world changes when their father steps down from the company.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/499/1248016.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/340/851248.jpg",
    genre_ids: [18], popularity: 800, vote_average: 9.3, vote_count: 13000, first_air_date: "2018-06-03",
  },
  {
    id: 1015, name: "Westworld", media_type: "tv",
    overview: "Set in the future, Westworld is a technologically-advanced, Western-themed amusement park populated by android 'hosts'. When the hosts begin to malfunction, chaos ensues.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/152/381173.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/174/435413.jpg",
    genre_ids: [10765, 18, 37], popularity: 750, vote_average: 8.6, vote_count: 11000, first_air_date: "2016-10-02",
  },

  // ── MOVIES ────────────────────────────────────────────────────────────────
  {
    id: 2001, title: "Inception", media_type: "movie",
    overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    poster_path: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    genre_ids: [28, 878, 9648], popularity: 950, vote_average: 8.8, vote_count: 35000, release_date: "2010-07-16",
  },
  {
    id: 2002, title: "Interstellar", media_type: "movie",
    overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    poster_path: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    genre_ids: [18, 878, 12], popularity: 900, vote_average: 8.6, vote_count: 32000, release_date: "2014-11-05",
  },
  {
    id: 2003, title: "The Dark Knight", media_type: "movie",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    poster_path: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg",
    genre_ids: [28, 80, 18], popularity: 1000, vote_average: 9.0, vote_count: 30000, release_date: "2008-07-14",
  },
  {
    id: 2004, title: "Avengers: Endgame", media_type: "movie",
    overview: "After the devastating events of Infinity War, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
    poster_path: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
    genre_ids: [28, 12, 878], popularity: 1100, vote_average: 8.4, vote_count: 26000, release_date: "2019-04-22",
  },
  {
    id: 2005, title: "The Matrix", media_type: "movie",
    overview: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth – the life he knows is the elaborate deception of an evil cyber-intelligence.",
    poster_path: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg",
    genre_ids: [28, 878], popularity: 880, vote_average: 8.7, vote_count: 25000, release_date: "1999-03-30",
  },
  {
    id: 2006, title: "Dune", media_type: "movie",
    overview: "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people.",
    poster_path: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/iopYFB1b6Bh7FWZh3onQhph1sih.jpg",
    genre_ids: [878, 12], popularity: 870, vote_average: 8.0, vote_count: 15000, release_date: "2021-09-15",
  },
  {
    id: 2007, title: "John Wick", media_type: "movie",
    overview: "An ex-hitman comes out of retirement to track down the gangsters that killed his dog and took everything from him.",
    poster_path: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/umC04Cozevu8nn3ZTIU9r9URiwV.jpg",
    genre_ids: [28, 53], popularity: 830, vote_average: 7.4, vote_count: 20000, release_date: "2014-10-22",
  },
  {
    id: 2008, title: "Everything Everywhere All at Once", media_type: "movie",
    overview: "A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes and connecting with the lives she could have led.",
    poster_path: "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/j98pTfxpIlZEMYhpv0fLfuqNf8E.jpg",
    genre_ids: [28, 12, 18], popularity: 820, vote_average: 7.8, vote_count: 12000, release_date: "2022-03-11",
  },
  {
    id: 2009, title: "Top Gun: Maverick", media_type: "movie",
    overview: "After more than thirty years of service as one of the Navy's top aviators, Pete Mitchell is pushing the envelope as a test pilot. When he finds himself training a detachment of graduates for a special assignment, he must confront the ghosts of his past.",
    poster_path: "https://image.tmdb.org/t/p/w500/62HCnUTHjWOcbkOmRdlRQiLh2QD.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/AkB4w1wEs8bPqG9RhLG6VNznhFP.jpg",
    genre_ids: [28, 18], popularity: 1050, vote_average: 8.3, vote_count: 18000, release_date: "2022-05-24",
  },
  {
    id: 2010, title: "Parasite", media_type: "movie",
    overview: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    poster_path: "https://image.tmdb.org/t/p/w500/7IiTTgloROVKhWhzoqihrsDNnB3.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
    genre_ids: [35, 18, 53], popularity: 780, vote_average: 8.5, vote_count: 17000, release_date: "2019-05-30",
  },
  {
    id: 2011, title: "No Time to Die", media_type: "movie",
    overview: "James Bond has left active service. His peace is short-lived when his old friend Felix Leiter from the CIA turns up asking for help.",
    poster_path: "https://image.tmdb.org/t/p/w500/iUgygt3fscRoKWCV1d0C7FbM9nh.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/1953j0QEbtN17WFFTnJHIm6bn6I.jpg",
    genre_ids: [12, 28], popularity: 760, vote_average: 7.3, vote_count: 14000, release_date: "2021-09-28",
  },
  {
    id: 2012, title: "Spider-Man: No Way Home", media_type: "movie",
    overview: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    poster_path: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg",
    genre_ids: [28, 12, 878], popularity: 1150, vote_average: 8.2, vote_count: 22000, release_date: "2021-12-15",
  },
  {
    id: 2013, title: "The Batman", media_type: "movie",
    overview: "When the Riddler, a sadistic serial killer, begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
    poster_path: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/5P8SmMzSNYikXpxil6BYzJ16611.jpg",
    genre_ids: [80, 28, 9648], popularity: 890, vote_average: 7.8, vote_count: 16000, release_date: "2022-03-01",
  },
  {
    id: 2014, title: "Blade Runner 2049", media_type: "movie",
    overview: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
    poster_path: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/ilRyazdMJwN3LHZB1kTCHqKqRFa.jpg",
    genre_ids: [878, 18, 9648], popularity: 740, vote_average: 8.0, vote_count: 13000, release_date: "2017-10-04",
  },
  {
    id: 2015, title: "Guardians of the Galaxy", media_type: "movie",
    overview: "Light years from Earth, 26 years after being abducted, Peter Quill finds himself the prime target of a manhunt after discovering an orb wanted by Ronan the Accuser.",
    poster_path: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/bHarw8xrmQeqf3t8HpuMY7zoK4x.jpg",
    genre_ids: [28, 12, 35], popularity: 810, vote_average: 8.0, vote_count: 25000, release_date: "2014-07-30",
  },
];

export async function fetchTMDB(endpoint: string, fallbackShuffle: boolean = false): Promise<Movie[]> {
  try {
    if (!API_KEY) throw new Error("No TMDB API Key");
    const res = await fetch(`${BASE_URL}${endpoint}?api_key=${API_KEY}`);
    if (!res.ok) throw new Error("TMDB Fetch Failed");
    const data = await res.json();
    return data.results as Movie[];
  } catch (error) {
    if (fallbackShuffle) {
      return [...MOCK_FALLBACK_DATA].sort(() => 0.5 - Math.random());
    }
    return MOCK_FALLBACK_DATA;
  }
}

// ── Image helper ──────────────────────────────────────────────────────────────
export const getImageUrl = (path: string | undefined, size: "w500" | "original" = "w500") => {
  if (!path) return "https://placehold.co/500x750/1a1a1a/333?text=No+Image";
  if (path.startsWith("http")) return path;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

// ── Category helpers: filter the mock data by media_type ─────────────────────
const movies = () => MOCK_FALLBACK_DATA.filter(m => m.media_type === "movie");
const tvShows = () => MOCK_FALLBACK_DATA.filter(m => m.media_type === "tv");
const shuffle = (arr: Movie[]) => [...arr].sort(() => 0.5 - Math.random());

export async function getTrendingMovies() {
  try {
    if (!API_KEY) throw new Error("no key");
    const res = await fetch(`${BASE_URL}/trending/all/day?api_key=${API_KEY}`);
    if (!res.ok) throw new Error("fail");
    return (await res.json()).results as Movie[];
  } catch { return shuffle(MOCK_FALLBACK_DATA).slice(0, 12); }
}

export async function getTopRatedMovies() {
  try {
    if (!API_KEY) throw new Error("no key");
    const res = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`);
    if (!res.ok) throw new Error("fail");
    return (await res.json()).results as Movie[];
  } catch { return shuffle(movies()).slice(0, 10); }
}

export async function getActionMovies() {
  try {
    if (!API_KEY) throw new Error("no key");
    const res = await fetch(`${BASE_URL}/discover/movie?with_genres=28&api_key=${API_KEY}`);
    if (!res.ok) throw new Error("fail");
    return (await res.json()).results as Movie[];
  } catch {
    return shuffle(movies().filter(m => m.genre_ids?.includes(28))).concat(shuffle(movies())).slice(0, 10);
  }
}

export async function getSciFiMovies() {
  try {
    if (!API_KEY) throw new Error("no key");
    const res = await fetch(`${BASE_URL}/discover/movie?with_genres=878&api_key=${API_KEY}`);
    if (!res.ok) throw new Error("fail");
    return (await res.json()).results as Movie[];
  } catch {
    return shuffle(movies().filter(m => m.genre_ids?.includes(878))).concat(shuffle(movies())).slice(0, 10);
  }
}

export async function getHorrorMovies() {
  try {
    if (!API_KEY) throw new Error("no key");
    const res = await fetch(`${BASE_URL}/discover/movie?with_genres=27&api_key=${API_KEY}`);
    if (!res.ok) throw new Error("fail");
    return (await res.json()).results as Movie[];
  } catch { return shuffle(movies()).slice(0, 10); }
}

export async function getTvShows() {
  try {
    if (!API_KEY) throw new Error("no key");
    const res = await fetch(`${BASE_URL}/discover/tv?api_key=${API_KEY}`);
    if (!res.ok) throw new Error("fail");
    return (await res.json()).results as Movie[];
  } catch { return shuffle(tvShows()).slice(0, 12); }
}

export async function searchMovies(query: string) {
  if (!query) return [];
  if (!API_KEY) {
    const q = query.toLowerCase();
    return MOCK_FALLBACK_DATA.filter(m =>
      m.title?.toLowerCase().includes(q) ||
      m.name?.toLowerCase().includes(q) ||
      m.overview?.toLowerCase().includes(q)
    );
  }
  try {
    const res = await fetch(`${BASE_URL}/search/multi?query=${encodeURIComponent(query)}&api_key=${API_KEY}`);
    if (!res.ok) throw new Error("fail");
    return (await res.json()).results as Movie[];
  } catch { return []; }
}
