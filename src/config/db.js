import dotenv from "dotenv"
dotenv.config()
import pkg from "pg";
const { Pool } = pkg;

const DBconnection = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

DBconnection.on("connect", () => {
  console.log("✅ SQL Database Connected...");
});

export default DBconnection;
