const express = require('express');
const { body } = require('express-validator');
const verifyToken = require('../middleware/verifyToken');
const handleValidation = require('../middleware/handleValidation');
const {
  register,
  login,
  logout,
  forgotPassword,
  resetPassword,
  getMe,
} = require('../controllers/auth.controller');

const router = express.Router();

const PASSWORD_REGEX =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

const passwordValidators = [
  body('password')
    .matches(PASSWORD_REGEX)
    .withMessage(
      'Password must be at least 8 characters with 1 uppercase, 1 number, and 1 special character'
    ),
];

const registerValidators = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Must be a valid email').normalizeEmail(),
  ...passwordValidators,
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords must match');
      }
      return true;
    }),
];

const loginValidators = [
  body('email').isEmail().withMessage('Must be a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

const forgotValidators = [
  body('email').isEmail().withMessage('Must be a valid email').normalizeEmail(),
];

const resetValidators = [
  ...passwordValidators,
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords must match');
      }
      return true;
    }),
];

router.post('/register', registerValidators, handleValidation, register);
router.post('/login', loginValidators, handleValidation, login);
router.post('/logout', verifyToken, logout);
router.post('/forgot-password', forgotValidators, handleValidation, forgotPassword);
router.post(
  '/reset-password/:token',
  resetValidators,
  handleValidation,
  resetPassword
);
router.get('/me', verifyToken, getMe);

module.exports = router;
