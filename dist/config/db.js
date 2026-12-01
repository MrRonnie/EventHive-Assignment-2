"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.testConnection = exports.pool = void 0;
const pg_1 = __importDefault(require("pg"));
const env_1 = __importDefault(require("./env"));
const { Pool } = pg_1.default;
exports.pool = new Pool({
    connectionString: env_1.default.connection_string,
});
const testConnection = async () => {
    try {
        await exports.pool.query("SELECT 1");
        console.log("Database connected successfully");
    }
    catch (error) {
        console.log("Database connection failed:", error);
    }
};
exports.testConnection = testConnection;
//# sourceMappingURL=db.js.map