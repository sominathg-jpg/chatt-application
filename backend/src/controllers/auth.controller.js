import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer";
import cloudinary from "../lib/coudnary.js";

// Set up Multer for handling file uploads
const storage = multer.memoryStorage(); // Stores the file in a Buffer in memory
const upload = multer({ storage: storage });

export const login = async (req, res) => {
  // console.log(req.body);

  const { username, password } = req.body;
  try {
    // Check user
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    console.log(isMatch);
    console.log(password);
    console.log(user.password);

    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    } else {
      // Generate JWT
      const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.json({
        success: true,
        message: "Login successful",
        token,
        user: {
          id: user._id,
          name: user.name,
          username: user.username,
          profile: user.avatar,
        },
      });
    }
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
export const register = async (req, res) => {
  try {
    const { name, username, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res
        .status(208)
        .json({ success: false, message: "Username already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = new User({ name, username, password: hashedPassword });
    await newUser.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        username: newUser.username,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
export const updateProfile = async (req, res) => {
  try {
    const profile_pic = req.file;
    const userId = req.params.id;

    console.log(profile_pic, "\n", userId);

    const foundUser = await User.findById({ _id: userId });
    console.log(foundUser);

    if (!profile_pic) {
      return res.status(400).json({
        success: false,
        message: "Profile pic is required",
      });
    }

    // Upload to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(
      `data:${profile_pic.mimetype};base64,${profile_pic.buffer.toString(
        "base64"
      )}`
    );

    console.log("Cloudinary Response:", uploadResponse);

    // Update user in DB
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { avatar: uploadResponse.secure_url },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    console.log("Updated User:", updatedUser);

    return res.status(200).json({
      success: true,
      message: "User Profile is updated",
      updatedUser,
    });
  } catch (error) {
    console.error("Update profile error:", error);
    if (error.http_code === 413) {
      return res.status(413).json({
        success: false,
        message:
          "The uploaded file is too large. Please upload a smaller file.",
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
