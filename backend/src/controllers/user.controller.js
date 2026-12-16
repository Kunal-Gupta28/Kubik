const { setAuthCookie, clearAuthCookie } = require("../config/cookie.config");
const { register, login, logout } = require("../services/user.service");
const asyncHandler = require("../utils/asyncHandler");

module.exports.registerUser = asyncHandler(async (req, res) => {
  const { user, token } = await register(req.body);
  setAuthCookie(res, token);
  res.status(201).json({ user });
});

module.exports.loginUser = asyncHandler(async (req, res) => {
  const { user, token } = await login(req.body);
  setAuthCookie(res, token);
  res.status(200).json({ user });
});

module.exports.getUserProfile = (req, res) => {
  res.status(200).json(req.user);
};

module.exports.updateProfile = asyncHandler(async (req, res) => {
  const { name, profilePicture } = req.body;
  const userId = req.user._id;
  const updatedUser = await userService.updateProfile({
    name,
    profilePicture,
    userId,
  });
  res.status(200).json({ message: "Profile updated successfully", user: updatedUser });
});

module.exports.logoutUser = asyncHandler(async (req, res) => {
  await logout(req.cookies.token);
  clearAuthCookie(res);
  res.status(200).json({ message: "Logged out successfully" });
});

exports.uploadImage = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const file = req.file;
  if (!file || !userId) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const updateProfileImage = await userService.updateProfileImage(userId, file);
  if (!updateProfileImage) {
    return res.status(400).json({ message: "Failed to update profile image" });
  }

  res.status(200).json({
    message: "Image uploaded successfully",
    url: file.path,
    public_id: file.filename,
  });
});
