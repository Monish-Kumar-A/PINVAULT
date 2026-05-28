const express = require("express");
const auth = require("../middleware/auth");
const {
  getProfile,
  updateMe,
  getSavedPosts,
  getLikedPosts,
} = require("../controllers/userController");

const router = express.Router();

router.put("/me/update", auth, updateMe);
router.get("/me/saved", auth, getSavedPosts);
router.get("/me/liked", auth, getLikedPosts);
router.get("/:id", getProfile);

module.exports = router;
