const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
 const authRoutes = require("./src/routes/auth.routes")
 const commentRoutes = require("./src/routes/comment.routes")
 const postRoutes = require("./src/routes/post.routes")
const app = express();
app.use(express.json());
app.use(cors());

app.use(authRoutes);
app.use(postRoutes);
app.use(commentRoutes)
module.exports = app
