import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRouter from "./routes/auth.route.js";
import messageRouter from "./routes/message.route.js";

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,               
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter)
app.use("/api/message",messageRouter)

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
