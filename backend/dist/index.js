"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const env_1 = require("./config/env");
const db_1 = require("./config/db");
async function bootstrap() {
    await (0, db_1.connectDb)();
    app_1.app.listen(env_1.env.PORT, () => {
        // eslint-disable-next-line no-console
        console.log(`Backend listening on http://localhost:${env_1.env.PORT}`);
    });
}
bootstrap().catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Failed to bootstrap server", error);
    process.exit(1);
});
