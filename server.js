import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import multer from "multer";
import fs from "fs"; // أضفنا هذا للتأكد من وجود المجلد
import { fileURLToPath } from "url";
import connectDatabase from "./config/db.js";
import user from "./routes/userRoute.js";
import projectRoute from "./routes/projectRoute.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
connectDatabase();

const app = express();

// --- 1. تعديل الـ CORS (هذا اللي بيحل مشكلة ERR_CONNECTION_REFUSED) ---
app.use(cors({
  origin: "http://localhost:5173", // رابط الـ Vite حقك
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// --- 2. التأكد من وجود مجلد uploads تلقائياً ---
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// --- 3. إعدادات Multer ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --- 4. المسارات (Routes) ---

app.post("/api/v1/upload", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded." });
  res.status(200).json({ 
    message: "File Uploaded Successfully! ✅", 
    filename: req.file.originalname,
    path: req.file.path 
  });
});

app.use("/api/v1/users", user);
app.use("/api/v1/projects", projectRoute);

app.get("/", (req, res) => {
  res.send("<h1>Linguist Manager Server is Running! 🚀</h1>");
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on: http://localhost:${PORT}`);
  console.log(`📂 Uploads directory is ready: ${uploadDir}`);
});