const jwt = require("jsonwebtoken");
const User = require("../models/User");

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const userPayload = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const passwordRule =
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@$!%*?&]).{8,}$/;

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, password, role, adminCode } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Name, email and password are required" });
    }
    if (!passwordRule.test(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password needs 8+ characters with upper, lower, number and special character",
      });
    }

    const requestedRole = role === "admin" ? "admin" : "user";

    // Anyone can sign up as a user; admin signup needs the secret code from .env
    if (requestedRole === "admin") {
      const expected = process.env.ADMIN_SIGNUP_CODE;
      if (!expected || adminCode !== expected) {
        return res
          .status(403)
          .json({ success: false, message: "Invalid admin access code" });
      }
    }

    const user = await User.create({
      name,
      email,
      password,
      role: requestedRole,
    });

    res.status(201).json({
      success: true,
      message: "Registration successful",
      token: signToken(user._id),
      user: userPayload(user),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    const user = await User.findOne({
      email: String(email).toLowerCase(),
    }).select("+password");

    if (!user || !(await user.matchPassword(password))) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    res.json({
      success: true,
      token: signToken(user._id),
      user: userPayload(user),
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me
const getMe = (req, res) => {
  res.json({ success: true, user: userPayload(req.user) });
};

module.exports = { register, login, getMe };
