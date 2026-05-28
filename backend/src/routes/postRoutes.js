const express = require("express");
const multer = require("multer");
const path = require("path");
const auth = require("../middleware/auth");
const {
  getPosts,
  getPostById,
  createPost,
  toggleLike,
  toggleSave,
  addComment,
  getComments,
  updateComment,
  deleteComment,
} = require("../controllers/postController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, "uploads"),
  filename: (_req, file, cb) =>
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`),
});
const upload = multer({
  storage,
  limits: { fileSize: 30 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = file.mimetype.startsWith("image/") || file.mimetype.startsWith("video/");
    if (!allowed) {
      return cb(new Error("Only image and video files are allowed"));
    }
    return cb(null, true);
  },
});

router.get("/", getPosts);
router.get("/:id", getPostById);
router.post("/", auth, upload.single("media"), createPost);
router.post("/:id/like", auth, toggleLike);
router.post("/:id/save", auth, toggleSave);
router.post("/:id/comment", auth, addComment);
router.get("/:id/comments", getComments);
router.put("/:id/comment/:commentId", auth, updateComment);
router.delete("/:id/comment/:commentId", auth, deleteComment);

module.exports = router;
