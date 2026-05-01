const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    jobLink: { type: String },
    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'],
      default: 'Applied',
    },
    appliedDate: { type: Date, required: true, default: Date.now },
    notes: { type: String, maxlength: 500 },
    location: { type: String },
    salary: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);
