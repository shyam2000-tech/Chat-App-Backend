import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import DBconnection from "../config/db.js";
import { sendOtpEmail } from "../service/email.service.js";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN;

// OTP
export const requestOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await DBconnection.query(
      "DELETE FROM otp_verifications WHERE email = $1",
      [email]
    );

    await DBconnection.query(
      `INSERT INTO otp_verifications (email, otp, expires_at)
       VALUES ($1, $2, $3)`,
      [email, otp, expiresAt]
    );

    await sendOtpEmail(email, otp);

    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("OTP Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Register
export const register = async (req, res) => {
  try {
    const { name, email, password, otp } = req.body;

    if (!name || !email || !password || !otp) {
      return res.status(400).json({ message: "All fields required" });
    }

    const otpResult = await DBconnection.query(
      `SELECT * FROM otp_verifications
       WHERE email = $1 AND otp = $2 AND expires_at > NOW()`,
      [email, otp]
    )

    if (otpResult.rowCount === 0) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userResult = await DBconnection.query(
      `INSERT INTO users (name, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, name, email`,
      [name, email, hashedPassword]
    );

    await DBconnection.query(
      "DELETE FROM otp_verifications WHERE email = $1",
      [email]
    );

    res.status(201).json({
      message: "User registered successfully",
      user: userResult.rows[0],
    });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Login 
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await DBconnection.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rowCount === 0) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const user = result.rows[0];
    console.log("userdata : ",user)
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user.id },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    )

    res.cookie("token", token, {
      httpOnly: true,   
      secure: false,    
      sameSite: "lax",      
      maxAge: 24 * 60 * 60 * 1000
    })

    res.status(200).json({
      message: "Login successful",
      data:user
    });

  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};