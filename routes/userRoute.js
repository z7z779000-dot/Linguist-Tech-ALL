import express from "express";
import { registerUser, loginUser, getUserProfile } from "../controllers/userController.js";
import { protect } from "../middleware/auth.js"; // 1. غيرنا الاسم هنا ليتوافق مع الملف الجديد

const router = express.Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);

// 2. استخدمنا protect هنا بدلاً من الاسم القديم
router.route("/me").get(protect, getUserProfile);

export default router;