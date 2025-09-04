import User from "../models/user.model.js";
import mongoose from "mongoose";
import Message from "../models/message.model.js";
import { getreceiverSocketId, io } from "../lib/socket.js";
export const getOtherUsers = async (req, res) => {
  const id = req.params.id;
  try {
    const users = await User.find({ _id: { $ne: id } }).select("-password");
    res.status(200).json({ users, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Intenal server error", success: false });
  }
};

export const getParticularUserMessages = async (req, res) => {
  const receiverId = req.body.receiverId; // can also come from query params
  const { id } = req.params; // current logged in user id

  console.log(
    "this is a get message for the perticular user fuction",
    receiverId,
    id
  );

  // 1. Input Validationrs

  if (!id || !receiverId) {
    return res.status(400).json({
      success: false,
      error: "User ID and receiver ID are required.",
    });
  }

  try {
    // 2. Ensure both are valid Mongo ObjectIds
    if (
      !mongoose.Types.ObjectId.isValid(id) ||
      !mongoose.Types.ObjectId.isValid(receiverId)
    ) {
      return res.status(400).json({
        success: false,
        error: "Invalid user ID or receiver ID format.",
      });
    }

    const messages = await Message.find({
      $or: [
        { senderId: id, receiverId },
        { senderId: receiverId, receiverId: id },
      ],
    }).sort({ createdAt: 1 });

    // 4. Response
    return res.status(200).json({
      success: true,
      messages,
    });
  } catch (error) {
    console.error("Error fetching messages:", error);
    return res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
};
export const sendMessage = async (req, res) => {
  const senderId = req.params.id;
  const { receiverId, message } = req.body;

  if (!senderId || !receiverId || !message) {
    return res
      .status(400)
      .json({ success: false, error: "Missing required fields" });
  }

  try {
    // Save message to DB
    const newMessage = new Message({ senderId, receiverId, text: message });
    await newMessage.save();

    // Emit to receiver if online
    const receiverSocketId = getreceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    // Respond to sender
    res.status(200).json({ success: true, message: newMessage });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};
