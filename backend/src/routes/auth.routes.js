import { Router } from "express";
import {
  login,
  register,
  updateProfile,
} from "../controllers/auth.controller.js";
import multer from "multer";
// Set up Multer for handling file uploads
const storage = multer.memoryStorage(); // Stores the file in a Buffer in memory
const upload = multer({ storage: storage });
import { protectdRoute } from "../middlewares/auth.middleware.js";
// import multer from "multer";
const router = Router();

router.post("/register", register);
router.post("/login", login);
router.put("/upate-profile/:id", upload.single("profile_pic"), updateProfile);

export default router;
