const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

console.log("🔥 AUTH ROUTES LOADED");

// =====================
// 🔹 TEST ROUTE
// =====================
router.get("/test", (req, res) => {
  res.send("Auth route working");
});

// =====================
// 🔹 REGISTER
// =====================
router.post("/register", async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json("All fields are required");
  }

  try {
    // Check if user exists
    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        return res.status(400).json("User already exists");
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert user
      db.query(
        "INSERT INTO users (firstName, lastName, email, password) VALUES (?, ?, ?, ?)",
        [firstName, lastName, email, hashedPassword], // ✅ FIXED HERE
        (err, result) => {
          if (err) return res.status(500).json(err);

          res.json("User registered successfully");
        }
      );
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

// =====================
// 🔹 LOGIN
// =====================
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json("Email and password required");
  }

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json("User not found");
    }

    const user = result[0];

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json("Invalid credentials");
    }

    // Generate token
    const token = jwt.sign(
      { id: user.id },
      "secretkey",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        firstName: user.firstName,   // ✅ FIXED
        lastName: user.lastName,     // ✅ FIXED
        email: user.email
      }
    });
  });
});

module.exports = router;