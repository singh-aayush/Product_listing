const express = require('express');
const router = express.Router();
const userCont = require('../controller/userController')
// const verifyToken = require('../middleware/auth')

router.post('/register', userCont.registerUser)
router.post('/login', userCont.login)

module.exports = router;