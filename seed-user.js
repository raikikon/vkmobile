/**
 * Run using:
 * node seed-user.js
 */

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

// 🔹 MongoDB connection
const MONGO_URI =
  "mongodb+srv://raikikon:Vkmobile22@entangle.r12kxvw.mongodb.net/entangle";

async function seedUser() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    const username = "sumit";      // 👈 change if needed
    const password = "sumit123";   // 👈 change if needed
    const role = "admin";

    // Check if user exists
    const existing = await User.findOne({ username });
    if (existing) {
      console.log("User already exists:", username);
      process.exit(0);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await User.create({
      username,
      password: hashedPassword,
      role
    });

    console.log("✅ User created successfully");
    console.log("Username:", username);
    console.log("Password:", password);
    console.log("Role:", role);

    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
}

seedUser();
