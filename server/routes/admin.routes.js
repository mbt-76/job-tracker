const express = require('express');
const mongoose = require('mongoose');
const { body, param } = require('express-validator');
const verifyToken = require('../middleware/verifyToken');
const checkRole = require('../middleware/checkRole');
const handleValidation = require('../middleware/handleValidation');
const {
  getAllUsers,
  toggleUserStatus,
  changeUserRole,
} = require('../controllers/admin.controller');

const router = express.Router();

router.use(verifyToken, checkRole('admin'));

router.get('/users', getAllUsers);

const mongoUserId = param('id').custom((v) => {
  if (!mongoose.Types.ObjectId.isValid(v)) {
    throw new Error('Invalid user id');
  }
  return true;
});

router.patch('/users/:id/status', mongoUserId, handleValidation, toggleUserStatus);

router.patch(
  '/users/:id/role',
  mongoUserId,
  body('role').isIn(['user', 'admin']).withMessage('Role must be user or admin'),
  handleValidation,
  changeUserRole
);

module.exports = router;
