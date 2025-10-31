const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// ✅ Register User
router.post("/register", async (req, res) => {
  const { username, password, balance } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    username,
    password: hashedPassword,
    balance,
  });

  await user.save();

  res.json({ message: "✅ User Registered Successfully" });
});

// ✅ Login User
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) return res.status(404).json({ error: "User not found!" });

  const validPass = await bcrypt.compare(password, user.password);
  if (!validPass)
    return res.status(400).json({ error: "Incorrect Password!" });

  const token = jwt.sign(
    { id: user._id, username: user.username },
    "SECRET_KEY"
  );

  res.json({ message: "✅ Login Successful", token });
});

module.exports = router;
