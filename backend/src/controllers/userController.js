const User = require("../models/User");
const Post = require("../models/Post");

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const posts = await Post.find({ user: user._id }).sort({ createdAt: -1 });
    return res.json({ user, posts });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updateMe = async (req, res) => {
  try {
    const { name, bio, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, bio, avatar },
      { new: true }
    ).select("-password");
    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getSavedPosts = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: "savedPosts",
      populate: { path: "user", select: "name avatar" },
    });
    return res.json({ posts: user?.savedPosts || [] });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getLikedPosts = async (req, res) => {
  try {
    const posts = await Post.find({ likes: req.user._id })
      .populate("user", "name avatar")
      .sort({ createdAt: -1 });
    return res.json({ posts });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { getProfile, updateMe, getSavedPosts, getLikedPosts };
