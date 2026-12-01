"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const db_1 = require("./config/db");
const env_1 = __importDefault(require("./config/env"));
const main = async () => {
    await (0, db_1.testConnection)();
    app_1.default.listen(env_1.default.port, () => {
        console.log(`The Express server is running on the port ${env_1.default.port}`);
    });
};
main();
//# sourceMappingURL=server.js.map