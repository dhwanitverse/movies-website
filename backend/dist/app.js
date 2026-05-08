"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const compression_1 = __importDefault(require("compression"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const env_1 = require("./config/env");
const rateLimit_middleware_1 = require("./middleware/rateLimit.middleware");
const error_middleware_1 = require("./middleware/error.middleware");
const auth_routes_1 = require("./modules/auth/auth.routes");
const users_routes_1 = require("./modules/users/users.routes");
const profiles_routes_1 = require("./modules/profiles/profiles.routes");
const categories_routes_1 = require("./modules/categories/categories.routes");
const movies_routes_1 = require("./modules/movies/movies.routes");
const watchlist_routes_1 = require("./modules/watchlist/watchlist.routes");
const history_routes_1 = require("./modules/history/history.routes");
const search_routes_1 = require("./modules/search/search.routes");
const admin_routes_1 = require("./modules/admin/admin.routes");
exports.app = (0, express_1.default)();
exports.app.use((0, helmet_1.default)());
exports.app.use((0, cors_1.default)({
    origin: env_1.env.CORS_ORIGIN,
    credentials: true,
}));
exports.app.use((0, compression_1.default)());
exports.app.use(express_1.default.json({ limit: "10mb" }));
exports.app.use((0, cookie_parser_1.default)());
exports.app.use((0, morgan_1.default)(env_1.env.NODE_ENV === "production" ? "combined" : "dev"));
exports.app.get("/api/v1/health", (_req, res) => {
    res.json({ success: true, message: "ok" });
});
exports.app.use("/api/v1", rateLimit_middleware_1.globalRateLimiter);
exports.app.use("/api/v1/auth", rateLimit_middleware_1.authRateLimiter, auth_routes_1.authRouter);
exports.app.use("/api/v1/users", users_routes_1.usersRouter);
exports.app.use("/api/v1/profiles", profiles_routes_1.profilesRouter);
exports.app.use("/api/v1/categories", categories_routes_1.categoriesRouter);
exports.app.use("/api/v1/movies", movies_routes_1.moviesRouter);
exports.app.use("/api/v1/watchlist", watchlist_routes_1.watchlistRouter);
exports.app.use("/api/v1/history", history_routes_1.historyRouter);
exports.app.use("/api/v1/search", search_routes_1.searchRouter);
exports.app.use("/api/v1/admin", admin_routes_1.adminRouter);
exports.app.use(error_middleware_1.notFoundHandler);
exports.app.use(error_middleware_1.errorHandler);
