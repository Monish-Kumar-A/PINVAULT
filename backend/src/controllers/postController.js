const Post = require("../models/Post");
const User = require("../models/User");

const formatTimeAgo = (dateInput) => {
  const diff = Date.now() - new Date(dateInput).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  const years = Math.floor(months / 12);
  return `${years}y ago`;
};

const getPosts = async (req, res) => {
  try {
    const { page = 1, limit = 12, q = "", category = "" } = req.query;
    const filters = {};
    if (q) {
      filters.$or = [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ];
    }
    if (category) {
      filters.category = category;
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [posts, total] = await Promise.all([
      Post.find(filters)
        .populate("user", "name avatar")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Post.countDocuments(filters),
    ]);

    return res.json({
      posts,
      page: Number(page),
      hasMore: skip + posts.length < total,
      total,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("user", "name avatar")
      .populate("comments.user", "name avatar");
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    return res.json(post);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const createPost = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    if (!title || !req.file) {
      return res.status(400).json({ message: "Title and media file are required" });
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    const mediaType = req.file.mimetype.startsWith("video/") ? "video" : "image";
    const post = await Post.create({
      user: req.user._id,
      title,
      description,
      category: category || "general",
      imageUrl,
      mediaType,
    });

    return res.status(201).json(post);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userId = req.user._id.toString();
    const hasLiked = post.likes.some((id) => id.toString() === userId);
    post.likes = hasLiked
      ? post.likes.filter((id) => id.toString() !== userId)
      : [...post.likes, req.user._id];

    await post.save();
    return res.json({ likes: post.likes.length, liked: !hasLiked });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const toggleSave = async (req, res) => {
  try {
    const postId = req.params.id;
    const user = await User.findById(req.user._id);
    const hasSaved = user.savedPosts.some((id) => id.toString() === postId);
    user.savedPosts = hasSaved
      ? user.savedPosts.filter((id) => id.toString() !== postId)
      : [...user.savedPosts, postId];
    await user.save();
    return res.json({ saved: !hasSaved });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const addComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ message: "Comment text required" });
    }
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    post.comments.unshift({ user: req.user._id, text });
    await post.save();
    await post.populate("comments.user", "name avatar");
    return res.status(201).json(post.comments[0]);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getComments = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("comments.user", "name avatar");
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    const comments = (post.comments || []).map((comment) => ({
      ...comment.toObject(),
      timeAgo: formatTimeAgo(comment.createdAt),
    }));
    return res.json({ comments });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updateComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Comment text required" });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = post.comments.id(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can edit only your comments" });
    }

    comment.text = text.trim();
    await post.save();
    await post.populate("comments.user", "name avatar");

    return res.json({ comment: post.comments.id(req.params.commentId) });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = post.comments.id(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can delete only your comments" });
    }

    post.comments.pull(req.params.commentId);
    await post.save();
    return res.json({ message: "Comment deleted" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPosts,
  getPostById,
  createPost,
  toggleLike,
  toggleSave,
  addComment,
  getComments,
  updateComment,
  deleteComment,
};
