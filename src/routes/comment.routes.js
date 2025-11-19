const express = require('express');
const router = express.Router();
const commentController = require('../controllers/comment.controller')
const authMiddleware = require("../middlewares/auth.middleware")
// Add comment to post
router.post('/api/posts/:id/comments',authMiddleware.authMiddleware, commentController.addComment);

// Delete comment (protected)
router.delete('/api/posts/:postId/comments/:commentId',commentController.deleteComment);

module.exports = router;