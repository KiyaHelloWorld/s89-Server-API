const express = require("express");
const router = express.Router();
const postController = require("../controllers/post");
const { verify, verifyAdmin } = require("../auth");

// Create
router.post("/addPost", verify, postController.createPost);

// Read (all posts)
router.get("/getAllPosts", verify, postController.getAllPosts);

// Read (single post) 
router.get("/getPost/:id", verify, postController.getPost);

// Update
router.patch("/updatePost/:id", verify, postController.updatePost);

// Delete 
router.delete("/deletePost/:id", verify, verifyAdmin, postController.deletePost);

module.exports = router;