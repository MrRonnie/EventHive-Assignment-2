import pg from "pg";
import config from "./env";

const { Pool } = pg;

export const pool = new Pool({
  connectionString: config.connection_string,
});

export const testConnection = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Database connection failed:", error);
  }
};
