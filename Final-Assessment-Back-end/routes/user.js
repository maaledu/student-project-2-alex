
const { Router } = require('express');
const { createUser, loginUser, getUser, deleteUser } = require('../controller/user');
const { auth } = require('../middleware/middleware');

const userRoute = Router();

userRoute
	.post('/user', createUser)
	.get('/user', auth, getUser)
	.delete('/user', auth, deleteUser)
	.post('/user/login', loginUser);

module.exports = { userRoute };
