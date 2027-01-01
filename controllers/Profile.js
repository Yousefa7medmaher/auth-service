import User from '../models/User.js';
import { sendResponse } from '../utils/response.js';

// Get user profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return sendResponse(res, 404, { message: 'User not found' });
    }
    sendResponse(res, 200, user);
  } catch (error) {
    console.error(error);
    sendResponse(res, 500, { message: 'Server error' });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const updates = {};
    const { name, phone } = req.body || {};
    if (typeof name === 'string' && name.trim().length >= 2) updates.name = name;
    if (typeof phone === 'string') updates.phone = phone;
    // Optionally allow email update, but usually not recommended
    // if (req.body.email) updates.email = req.body.email;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { returnDocument: 'after', runValidators: true, select: '-password' }
    );
    if (!user) {
      return sendResponse(res, 404, { message: 'User not found' });
    }
    sendResponse(res, 200, user);
  } catch (error) {
    console.error(error);
    sendResponse(res, 500, { message: 'Server error' });
  }
};

export { getProfile, updateProfile }; 