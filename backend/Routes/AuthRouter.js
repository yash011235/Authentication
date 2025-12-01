const { signup, login, deleteUser, updateUser } = require('../Controllers/AuthController');
const { signupValidation, loginValidation } = require('../Middlewares/Authvalidation');
const authMiddleware = require('../Middlewares/AuthMiddleware'); // for JWT verification
const router = require('express').Router();

router.post('/login', loginValidation, login);
router.post('/signup', signupValidation, signup);

// Protect the delete route with JWT middleware
router.delete('/delete', authMiddleware, deleteUser);
router.put('/update', authMiddleware, updateUser);

module.exports = router;
