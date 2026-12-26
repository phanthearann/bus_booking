const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.register = async (req, res) => {
  const { name, email, phone, password } = req.body || {};
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Name, email and password are required" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  try {
    const user = await User.create({ name, email, phone, passwordHash });
    res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Email already used" });
    }
    throw err;
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const user = await User.findOne({
    email: String(email).toLowerCase().trim(),
  });
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) {
    return res.status(401).json({ message: "Wrong email or password" });
  }
  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );
  res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
};

exports.changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body || {};
  if (!oldPassword || !newPassword || newPassword.length < 6) {
    return res
      .status(400)
      .json({ message: "New password needs 6+ characters" });
  }
  const user = await User.findById(req.user.id);
  const ok = user && (await bcrypt.compare(oldPassword, user.passwordHash));
  if (!ok) return res.status(400).json({ message: "Old password is wrong" });

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  await user.save();
  res.json({ message: "Password changed" });
};
