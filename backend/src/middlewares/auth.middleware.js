import jwt from "jsonwebtoken";

import User from "../models/user.model.js";
import doetenv from "dotenv";
doetenv.config();
export const protectdRoute = async (req, res, next) => {
  // if (req.headers) {
  //   console.log(req.headers);
  // }
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get the token from the header
      const token = req.headers.authorization.split(" ")[1];

      // Verify the token using your secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user by ID from the decoded token's payload,
      // and attach the user object (without password) to the request.
      req.user = await User.findById(decoded.id).select("-password");

      // Proceed to the next middleware or route handler
      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }
};
