/**
 * Populates MongoDB with a small, realistic test dataset.
 * Safe to re-run: removes only users with seed emails and their jobs, then reinserts.
 *
 * Usage: from server/ → npm run seed
 * Login for all seed accounts (same password): TestPass#1
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Job = require('../models/Job');

const PASSWORD_PLAIN = 'TestPass#1';

const SEED_EMAILS = [
  'admin@seed.jobtracker.local',
  'sara.ahmed@seed.jobtracker.local',
  'omar.khan@seed.jobtracker.local',
];

async function main() {
  if (!process.env.MONGO_URI) {
    process.stderr.write('MONGO_URI is not set in .env\n');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);

  const existingSeedUsers = await User.find({ email: { $in: SEED_EMAILS } }).select('_id');
  const ids = existingSeedUsers.map((u) => u._id);
  if (ids.length) {
    await Job.deleteMany({ user: { $in: ids } });
    await User.deleteMany({ _id: { $in: ids } });
  }

  const hash = await bcrypt.hash(PASSWORD_PLAIN, 12);

  const admin = await User.create({
    name: 'Ayesha Malik',
    email: SEED_EMAILS[0],
    password: hash,
    role: 'admin',
    isActive: true,
  });

  const sara = await User.create({
    name: 'Sara Ahmed',
    email: SEED_EMAILS[1],
    password: hash,
    role: 'user',
    isActive: true,
  });

  const omar = await User.create({
    name: 'Omar Khan',
    email: SEED_EMAILS[2],
    password: hash,
    role: 'user',
    isActive: true,
  });

  await Job.insertMany([
    {
      user: admin._id,
      company: 'NUST SEECS',
      role: 'Undergraduate Research Assistant (CS)',
      jobLink: 'https://www.seecs.nust.edu.pk/',
      status: 'Applied',
      appliedDate: new Date('2026-02-10'),
      location: 'Islamabad',
      salary: 'Stipend PKR 25k / month',
      notes: 'Part-time campus role; aligns with final-year project.',
    },
    {
      user: sara._id,
      company: 'Systems Limited',
      role: 'Software Engineering Intern',
      jobLink: 'https://www.systemsltd.com/careers',
      status: 'Applied',
      appliedDate: new Date('2026-01-18'),
      location: 'Karachi',
      salary: '—',
      notes: 'Summer cohort; referral from alumni.',
    },
    {
      user: sara._id,
      company: '10Pearls',
      role: 'Associate Software Engineer (Graduate)',
      jobLink: 'https://10pearls.com/careers',
      status: 'Interview',
      appliedDate: new Date('2026-02-03'),
      location: 'Remote (Pakistan)',
      notes: 'First technical scheduled for next week.',
    },
    {
      user: sara._id,
      company: 'Arbisoft',
      role: 'Full Stack Developer Intern',
      status: 'Offer',
      appliedDate: new Date('2025-12-12'),
      location: 'Lahore',
      salary: 'PKR 60k / month (intern)',
      notes: 'Offer received; comparing with other timelines.',
    },
    {
      user: sara._id,
      company: 'Daraz',
      role: 'Business Analyst Intern',
      status: 'Rejected',
      appliedDate: new Date('2025-11-22'),
      location: 'Karachi',
      notes: 'Automated rejection after online assessment.',
    },
    {
      user: omar._id,
      company: 'TPS Worldwide',
      role: '.NET Developer Trainee',
      jobLink: 'https://www.tpstech.com/',
      status: 'Interview',
      appliedDate: new Date('2026-02-20'),
      location: 'Karachi',
    },
    {
      user: omar._id,
      company: 'Meezan Bank',
      role: 'IT Management Trainee Officer',
      status: 'Applied',
      appliedDate: new Date('2026-03-02'),
      location: 'Karachi',
      notes: 'Applied via campus placement portal.',
    },
    {
      user: omar._id,
      company: 'Confidential (FAANG)',
      role: 'Software Engineer Intern',
      status: 'Withdrawn',
      appliedDate: new Date('2025-10-06'),
      location: 'Remote',
      notes: 'Withdrew after accepting another offer timeline.',
    },
  ]);

  await mongoose.disconnect();

  process.stdout.write(
    [
      'Seed completed.\n',
      '  Users: 3 (1 admin, 2 students)\n',
      '  Jobs: 8\n',
      '  Password for all seed logins: TestPass#1\n',
      '  Emails:\n',
      `    ${SEED_EMAILS[0]} (admin)\n`,
      `    ${SEED_EMAILS[1]}\n`,
      `    ${SEED_EMAILS[2]}\n`,
    ].join('')
  );
}

main().catch((err) => {
  process.stderr.write(String(err.message || err) + '\n');
  mongoose.disconnect().finally(() => process.exit(1));
});
