import { useEffect, useState } from 'react';

export default function About() {
  const [visible, setVisible] = useState(false);
  useEffect(() => setVisible(true), []);

  return (
    <div
      className={`mx-auto max-w-3xl px-4 py-12 transition-opacity duration-500 sm:px-6 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <h1 className="text-3xl font-bold text-slate-900">About this project</h1>
      <p className="mt-4 text-slate-600">
        This Smart Internship &amp; Job Application Tracker is a full-stack MERN application
        built for the Web Programming course (Spring 2026). Students can register, sign in
        securely with JWT cookies, and maintain a personal pipeline of applications with
        analytics tailored to their own data.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-slate-900">Tech stack</h2>
      <ul className="mt-3 list-inside list-disc space-y-1 text-slate-600">
        <li>Frontend: React (Vite), React Router, Axios, React Hook Form, Chart.js, Tailwind CSS</li>
        <li>Backend: Node.js, Express, Mongoose, JWT, bcrypt, express-validator, Nodemailer</li>
        <li>Database: MongoDB</li>
      </ul>
      <h2 className="mt-10 text-xl font-semibold text-slate-900">Team</h2>
      <ul className="mt-3 space-y-2 text-slate-700">
        <li>Syed Muhammad Mustafa — 23i-0661</li>
        <li>Muhammad bin Taimur — 23i-0810</li>
      </ul>
    </div>
  );
}
