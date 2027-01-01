import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { sendResponse } from "../utils/response.js";

/**
 * Register a new user with validation and encrypted password.
 *
 * @param {object} req - Express request object. Expects body to contain:
 *   @param {string} req.body.name - The user's name (required, min 2 characters).
 *   @param {string} req.body.email - The user's email (required, must be valid and unique).
 *   @param {string} req.body.password - The user's password (required, min 6 characters).
 * @param {object} res - Express response object.
 *
 * @returns {object} 201 with user info (excluding password) on success,
 *                   400/409 on validation errors,
 *                   500 on server error.
 */
const register = async (req, res) => {
  try {
    // "role" is ignored on purpose: otherwise anyone could register as admin
    const { name, email, password } = req.body || {};

    // Field validations
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return sendResponse(res, 400, { error: "Name is required and must be at least 2 characters." });
    }
    if (!email || typeof email !== "string" || !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      return sendResponse(res, 400, { error: "A valid email is required." });
    }
    if (!password || typeof password !== "string" || password.length < 6) {
      return sendResponse(res, 400, { error: "Password is required and must be at least 6 characters." });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return sendResponse(res, 409, { error: "Email already registered." });
    }

    // Encrypt password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: "student",
    });

    await user.save();

    // Respond with user info (excluding password)
    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    };

    return sendResponse(res, 201, { message: "User registered successfully", user: userResponse });
  } catch (error) {
    if (error.code === 11000) return sendResponse(res, 409, { error: "Email already registered." });
    console.error(error);
    return sendResponse(res, 500, { error: "Server error" });
  }
};

export default register;