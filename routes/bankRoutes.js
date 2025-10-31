const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ Check Balance
router.get("/balance", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({ balance: user.balance });
});

// ✅ Deposit Money
router.post("/deposit", auth, async (req, res) => {
  const { amount } = req.body;
  const user = await User.findById(req.user.id);
  user.balance += amount;
  await user.save();
  res.json({ message: "✅ Deposit Successful", balance: user.balance });
});

// ✅ Withdraw Money
router.post("/withdraw", auth, async (req, res) => {
  const { amount } = req.body;
  const user = await User.findById(req.user.id);

  if (user.balance < amount) {
    return res.status(400).json({ error: "❌ Insufficient Balance!" });
  }

  user.balance -= amount;
  await user.save();

  res.json({ message: "✅ Withdrawal Successful", balance: user.balance });
});

module.exports = router;
