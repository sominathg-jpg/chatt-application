import { Router } from "express";
import {
  getOtherUsers,
  getParticularUserMessages,
  sendMessage,
} from "../controllers/message.controller.js";

const router = Router();

router.get("/get-other-users/:id", getOtherUsers);
router.post("/get-perticular-friend-messages/:id", getParticularUserMessages);
router.post("/send-message/:id", sendMessage);
export default router;
