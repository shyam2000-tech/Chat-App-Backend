import DBconnection from "../config/db.js";
import { sendNewMessageEmail } from "../service/email.service.js";
import { onlineUsers } from "../socket/onlineUser.js";


// Send Message
export const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.id;
    const { receiverId, message } = req.body;

    if (!receiverId || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // msg saving
    const result = await DBconnection.query(
      `INSERT INTO messages (sender_id, receiver_id, message)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [senderId, receiverId, message]
    );

    //check online or offline
    const receiverSocketId = onlineUsers.get(receiverId.toString());

    if (receiverSocketId) {
      io.to(receiverSocketId).emit("new-message", result.rows[0]);
    }
    //If offline sent email msg
    else {
      const userResult = await DBconnection.query(
        "SELECT email FROM users WHERE id = $1",
        [receiverId]
      );

      if (userResult.rowCount > 0) {
        await sendNewMessageEmail(
          userResult.rows[0].email,
          "New message on Chat App",
          message.slice(0, 80)
        );
      }
    }

    res.status(201).json({
      message: "Message sent",
      data: result.rows[0],
      emailFallback: !receiverSocketId,
    });
  } catch (error) {
    console.error("Send Message Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// GetMessage API
export const getMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const { receiverId } = req.params;

    const result = await DBconnection.query(
      `
      SELECT *
      FROM messages
      WHERE
        (sender_id = $1 AND receiver_id = $2)
        OR
        (sender_id = $2 AND receiver_id = $1)
      ORDER BY created_at ASC
      `,
      [userId, receiverId]
    );

    res.json({
      messages: result.rows,
    });
  } catch (error) {
    console.error("Get Messages Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
