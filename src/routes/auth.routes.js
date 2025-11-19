const express = require('express');
const router = express.Router();
const authControllers = require("../controllers/auth.controller")
//user auth APIs
router.post('/api/auth/register',authControllers. registerUser);
router.post('/api/auth/login', authControllers.LoginUser);

module.exports = router;