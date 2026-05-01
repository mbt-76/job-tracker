const mongoose = require('mongoose');
const Job = require('../models/Job');

async function getAllJobs(req, res) {
  const filter = { user: req.user.id };
  if (req.query.status) {
    filter.status = req.query.status;
  }
  const jobs = await Job.find(filter).sort({ createdAt: -1 });
  return res.status(200).json(jobs);
}

async function getJobById(req, res) {
  const job = await Job.findOne({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!job) {
    return res.status(404).json({ message: 'Application not found' });
  }
  return res.status(200).json(job);
}

async function createJob(req, res) {
  const {
    company,
    role,
    jobLink,
    status,
    appliedDate,
    notes,
    location,
    salary,
  } = req.body;
  const job = await Job.create({
    user: req.user.id,
    company,
    role,
    jobLink,
    status,
    appliedDate: appliedDate || Date.now(),
    notes,
    location,
    salary,
  });
  return res.status(201).json(job);
}

async function updateJob(req, res) {
  const job = await Job.findOne({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!job) {
    return res.status(404).json({ message: 'Application not found' });
  }
  const allowed = [
    'company',
    'role',
    'jobLink',
    'status',
    'appliedDate',
    'notes',
    'location',
    'salary',
  ];
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) job[key] = req.body[key];
  });
  await job.save();
  return res.status(200).json(job);
}

async function deleteJob(req, res) {
  const result = await Job.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!result) {
    return res.status(404).json({ message: 'Application not found' });
  }
  return res.status(200).json({ message: 'Application deleted' });
}

async function getStats(req, res) {
  const userId = new mongoose.Types.ObjectId(req.user.id);
  const rows = await Job.aggregate([
    { $match: { user: userId } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const total = await Job.countDocuments({ user: userId });
  const out = {
    total,
    Applied: 0,
    Interview: 0,
    Offer: 0,
    Rejected: 0,
    Withdrawn: 0,
  };
  rows.forEach((r) => {
    if (r._id && out[r._id] !== undefined) {
      out[r._id] = r.count;
    }
  });
  return res.status(200).json(out);
}

module.exports = {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getStats,
};
