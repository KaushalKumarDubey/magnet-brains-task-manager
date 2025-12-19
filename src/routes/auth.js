const express = require('express');
const router = express.Router();
const { register, login, getUsers, deleteUser } = require('../controller/auth.js');
const requireAuth = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/users', requireAuth, getUsers);
router.delete('/users/:id', requireAuth, deleteUser);

module.exports = router;
