 const Post = require("../models/postModel");
 const User = require("../models/userModel")

// Add comment to post
 async function addComment (req, res)  {
  try {
    const { content } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const comment = {
      user: req.userId,
      username: req.user.username,
      content
    };

    post.comments.push(comment);
    await post.save();

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add comment' });
  }
};

// Delete comment (protected)
async function deleteComment(req, res)  {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const comment = post.comments.id(req.params.commentId);
    
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    if (comment.user.toString() !== req.userId.toString()) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    comment.remove();
    await post.save();

    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete comment' });
  }
};
module.exports = {
    addComment,
    deleteComment,
}