import express from "express";
import { requestOtp, register, login } from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/request-otp", requestOtp);
authRouter.post("/register", register);
authRouter.post("/login", login);

export default authRouter