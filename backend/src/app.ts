import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import { authRateLimiter, globalRateLimiter } from "./middleware/rateLimit.middleware";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";
import { authRouter } from "./modules/auth/auth.routes";
import { usersRouter } from "./modules/users/users.routes";
import { profilesRouter } from "./modules/profiles/profiles.routes";
import { categoriesRouter } from "./modules/categories/categories.routes";
import { moviesRouter } from "./modules/movies/movies.routes";
import { watchlistRouter } from "./modules/watchlist/watchlist.routes";
import { historyRouter } from "./modules/history/history.routes";
import { searchRouter } from "./modules/search/search.routes";
import { adminRouter } from "./modules/admin/admin.routes";

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  })
);
app.use(compression());
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

app.get("/api/v1/health", (_req, res) => {
  res.json({ success: true, message: "ok" });
});

app.use("/api/v1", globalRateLimiter);
app.use("/api/v1/auth", authRateLimiter, authRouter);
app.use("/api/v1/users", usersRouter);
app.use("/api/v1/profiles", profilesRouter);
app.use("/api/v1/categories", categoriesRouter);
app.use("/api/v1/movies", moviesRouter);
app.use("/api/v1/watchlist", watchlistRouter);
app.use("/api/v1/history", historyRouter);
app.use("/api/v1/search", searchRouter);
app.use("/api/v1/admin", adminRouter);

app.use(notFoundHandler);
app.use(errorHandler);

