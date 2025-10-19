// ================================
// 🧠 نظام إدارة الطلاب - جاهز للنشر على Railway
// ================================

// استدعاء المكتبات المطلوبة
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import pkg from "pg";
import dotenv from "dotenv";

// تحميل المتغيرات من ملف .env
dotenv.config();

const { Pool } = pkg;
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// ======================================================
// إعداد الاتصال بقاعدة البيانات
// ======================================================
const connectionString =
  process.env.DATABASE_URL ||
  "postgres://postgres:a@localhost:5432/student_management";

const pool = new Pool({
  connectionString,
  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : false,
});

// اختبار الاتصال بقاعدة البيانات
pool
  .connect()
  .then(() => console.log("📦 Connected to PostgreSQL successfully"))
  .catch((err) =>
    console.error("❌ Database connection error:", err.message)
  );

// ======================================================
// API: جلب بيانات جميع الطلاب
// ======================================================
app.get("/students", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM student_data");
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching students:", err.message);
    res.status(500).send("Server Error");
  }
});

// ======================================================
// نقطة اختبار السيرفر
// ======================================================
app.get("/", (req, res) => {
  res.send("✅ Student Management API is running...");
});

// ======================================================
// تشغيل السيرفر
// ======================================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
