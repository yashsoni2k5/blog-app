const express = require('express');
const router = express.Router();
const postController = require("../controllers/post.controller")
const authMiddleware = require("../middlewares/auth.middleware")

router.get('/api/posts', authMiddleware.authMiddleware,postController.GetPosts);

// Get single post
router.get('/api/posts/:id',authMiddleware.authMiddleware,postController.getSinglePosts);

// Create post (protected)
router.post('/api/posts',authMiddleware.authMiddleware,postController.createPost);

// Update post (protected)
router.put('/api/posts/:id',authMiddleware.authMiddleware,postController.updatePost);

// Delete post (protected)
router.delete('/api/posts/:id',authMiddleware.authMiddleware,postController.deletePost);

module.exports = router;