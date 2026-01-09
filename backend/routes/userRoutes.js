import express from "express";
import {
  loginUser,
  registerUser,
  adminLogin,
} from "../controllers/userController.js";

const router = express.Router();

// TEST ROUTE
router.get("/", (req, res) => {
  res.status(200).json({ message: "User API working" });
});

// AUTH ROUTES
router.post("/login", loginUser);
router.post("/register", registerUser);
router.post("/admin", adminLogin);

export default router;
