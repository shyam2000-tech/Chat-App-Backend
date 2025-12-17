import nodemailer from "nodemailer";

const user = process.env.EMAIL_USER;
const pass = process.env.EMAIL_PASS;

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user,
    pass,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export const sendOtpEmail = async (to, otp) => {
  await transporter.sendMail({
    from: `"Chat App" <${user}>`,
    to,
    subject: "🔐 Your Secure Login Code",
    html: `
    <div style="
      background:#0b0f1a;
      padding:40px 0;
      font-family: 'Segoe UI', Arial, sans-serif;
    ">
      <table align="center" width="100%" cellpadding="0" cellspacing="0"
        style="
          max-width:640px;
          background:#0f172a;
          border-radius:20px;
          box-shadow:0 0 40px rgba(99,102,241,0.4);
          overflow:hidden;
        ">

        <!-- TOP GLOW BAR -->
        <tr>
          <td style="
            height:6px;
            background:linear-gradient(90deg,#22d3ee,#6366f1,#ec4899);
          "></td>
        </tr>

        <!-- HEADER -->
        <tr>
          <td style="padding:35px;text-align:center;">
            <h1 style="
              margin:0;
              font-size:30px;
              font-weight:800;
              color:#e5e7eb;
              letter-spacing:1px;
            ">
              CHAT<span style="color:#6366f1;">APP</span>
            </h1>
            <p style="
              margin-top:8px;
              color:#94a3b8;
              font-size:14px;
            ">
              Secure Verification System
            </p>
          </td>
        </tr>

        <!-- CONTENT -->
        <tr>
          <td style="padding:30px 40px;color:#e5e7eb;">
            <p style="font-size:16px;line-height:1.7;color:#cbd5f5;">
              Someone is trying to access your Chat App account.
              Use the code below to confirm it’s really you.
            </p>

            <!-- OTP NEON BLOCK -->
            <div style="
              margin:40px auto;
              padding:30px;
              text-align:center;
              border-radius:16px;
              background:
                linear-gradient(#0f172a, #0f172a) padding-box,
                linear-gradient(120deg,#22d3ee,#6366f1,#ec4899) border-box;
              border:2px solid transparent;
              box-shadow:
                0 0 25px rgba(99,102,241,0.6),
                inset 0 0 20px rgba(99,102,241,0.3);
            ">
              <div style="
                font-size:42px;
                font-weight:900;
                letter-spacing:12px;
                color:#ffffff;
                text-shadow:
                  0 0 10px #6366f1,
                  0 0 20px #6366f1;
              ">
                ${otp}
              </div>
              <div style="
                margin-top:12px;
                font-size:13px;
                color:#a5b4fc;
              ">
                Code expires in 5 minutes
              </div>
            </div>

            <!-- WARNING -->
            <div style="
              background:#020617;
              border-radius:10px;
              padding:16px;
              font-size:13px;
              color:#fca5a5;
              box-shadow:inset 0 0 10px rgba(239,68,68,0.3);
            ">
              🚫 Do not share this code.  
              Chat App staff will never ask for your OTP.
            </div>

            <p style="
              margin-top:30px;
              font-size:14px;
              color:#94a3b8;
            ">
              If this wasn’t you, simply ignore this email.
            </p>

            <p style="
              margin-top:25px;
              font-size:14px;
              color:#e5e7eb;
            ">
              — Chat App Security Team
            </p>
          </td>
        </tr>

        <!-- FOOTER -->
        <tr>
          <td style="
            text-align:center;
            padding:18px;
            font-size:12px;
            color:#64748b;
            background:#020617;
          ">
            © ${new Date().getFullYear()} Chat App · Encrypted & Protected
          </td>
        </tr>

      </table>
    </div>
    `,
  });
};

export const sendNewMessageEmail = async (to, senderName, messagePreview) => {
  await transporter.sendMail({
    from: `"Chat App" <${user}>`,
    to,
    subject: "💬 You have a new message",
    html: `
    <div style="
      background:#f1f5f9;
      padding:30px 0;
      font-family: Arial, Helvetica, sans-serif;
    ">
      <table align="center" width="100%" cellpadding="0" cellspacing="0"
        style="
          max-width:520px;
          background:#ffffff;
          border-radius:12px;
          box-shadow:0 10px 30px rgba(0,0,0,0.08);
          overflow:hidden;
        ">

        <!-- HEADER -->
        <tr>
          <td style="
            padding:20px;
            text-align:center;
            background:#2563eb;
            color:#ffffff;
          ">
            <h2 style="margin:0;font-size:22px;">
              Chat App
            </h2>
            <p style="margin:6px 0 0;font-size:13px;opacity:0.9;">
              New Message Alert
            </p>
          </td>
        </tr>

        <!-- BODY -->
        <tr>
          <td style="padding:25px;color:#1f2937;">
            <p style="font-size:16px;margin:0 0 12px;">
              Hi 👋
            </p>

            <p style="font-size:15px;line-height:1.6;">
              <strong>${senderName}</strong> sent you a new message on Chat App.
            </p>

            <!-- MESSAGE PREVIEW -->
            <div style="
              margin:20px 0;
              padding:15px;
              background:#f8fafc;
              border-left:4px solid #2563eb;
              border-radius:6px;
              font-size:14px;
              color:#374151;
            ">
              ${messagePreview}
            </div>

            <!-- BUTTON -->
            <div style="text-align:center;margin-top:25px;">
              <a href="http://localhost:3000/home"
                style="
                  display:inline-block;
                  padding:12px 22px;
                  background:#2563eb;
                  color:#ffffff;
                  text-decoration:none;
                  border-radius:8px;
                  font-size:14px;
                  font-weight:600;
                ">
                Open Chat
              </a>
            </div>

            <p style="
              margin-top:25px;
              font-size:13px;
              color:#6b7280;
            ">
              If you’re not expecting this message, you can safely ignore this email.
            </p>
          </td>
        </tr>

        <!-- FOOTER -->
        <tr>
          <td style="
            text-align:center;
            padding:15px;
            font-size:12px;
            color:#9ca3af;
            background:#f8fafc;
          ">
            © ${new Date().getFullYear()} Chat App
          </td>
        </tr>

      </table>
    </div>
    `,
  });
};

