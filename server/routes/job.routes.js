const express = require('express');
const mongoose = require('mongoose');
const { body, query, param } = require('express-validator');
const verifyToken = require('../middleware/verifyToken');
const handleValidation = require('../middleware/handleValidation');
const {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getStats,
} = require('../controllers/job.controller');

const router = express.Router();

const JOB_STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];

const jobCreateValidators = [
  body('company').trim().notEmpty().withMessage('Company is required'),
  body('role').trim().notEmpty().withMessage('Role is required'),
  body('status')
    .optional()
    .isIn(JOB_STATUSES)
    .withMessage('Invalid status'),
  body('appliedDate')
    .notEmpty()
    .withMessage('Applied date is required')
    .custom((value) => {
      const d = new Date(value);
      if (Number.isNaN(d.getTime())) {
        throw new Error('Must be a valid date');
      }
      if (d > new Date()) {
        throw new Error('Date cannot be in the future');
      }
      return true;
    }),
  body('notes').optional().isLength({ max: 500 }).withMessage('Notes max 500 characters'),
];

const jobUpdateValidators = [
  body('company').optional().trim().notEmpty(),
  body('role').optional().trim().notEmpty(),
  body('status')
    .optional()
    .isIn(JOB_STATUSES)
    .withMessage('Invalid status'),
  body('appliedDate')
    .optional()
    .custom((value) => {
      if (value === undefined || value === null || value === '') return true;
      const d = new Date(value);
      if (Number.isNaN(d.getTime())) {
        throw new Error('Must be a valid date');
      }
      if (d > new Date()) {
        throw new Error('Date cannot be in the future');
      }
      return true;
    }),
  body('notes').optional().isLength({ max: 500 }).withMessage('Notes max 500 characters'),
];

const listQueryValidators = [
  query('status')
    .optional()
    .isIn(JOB_STATUSES)
    .withMessage('Invalid status filter'),
];

router.use(verifyToken);

router.get('/', listQueryValidators, handleValidation, getAllJobs);
router.post('/', jobCreateValidators, handleValidation, createJob);
router.get('/stats', getStats);
const mongoIdParam = param('id').custom((v) => {
  if (!mongoose.Types.ObjectId.isValid(v)) {
    throw new Error('Invalid id');
  }
  return true;
});

router.get('/:id', mongoIdParam, handleValidation, getJobById);
router.put('/:id', mongoIdParam, jobUpdateValidators, handleValidation, updateJob);
router.delete('/:id', mongoIdParam, handleValidation, deleteJob);

module.exports = router;
