const express = require("express");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const path = require("path");
const multer = require("multer");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // serve resumes

let db;
const dbPath = path.join(__dirname, "webjaal.db");

// Initialize DB
const initDB = async () => {
  db = await open({ filename: dbPath, driver: sqlite3.Database });
  await db.exec(`
    CREATE TABLE IF NOT EXISTS job_applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      gmail TEXT,
      phone TEXT,
      resume TEXT
    );
  `);
};
initDB();

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// API: Submit job application
app.post("/apply", upload.single("resume"), async (req, res) => {
  const { name, gmail, phone } = req.body;
  const resumePath = req.file ? req.file.filename : null;

  await db.run(
    `INSERT INTO job_applications (name, gmail, phone, resume) VALUES (?, ?, ?, ?)`,
    [name, gmail, phone, resumePath]
  );

  res.json({ message: "Application submitted successfully!" });
});

// API: Fetch all applications
app.get("/applications", async (req, res) => {
  const apps = await db.all(`SELECT * FROM job_applications`);
  res.json(apps);
});

app.listen(5000, () => console.log("✅ Backend running on http://localhost:5000"));
