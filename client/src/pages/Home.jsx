import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const ctaTo = user ? '/dashboard' : '/register';

  return (
    <div
      className={`mx-auto max-w-7xl px-4 py-12 transition-opacity duration-500 sm:px-6 lg:px-8 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 px-6 py-16 text-center text-white shadow-xl sm:px-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Job Tracker</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">
          Organize every application, visualize your progress, and stay interview-ready.
        </p>
        <Link
          to={ctaTo}
          className="mt-8 inline-block scale-100 rounded-lg bg-white px-8 py-3 font-semibold text-indigo-700 shadow transition hover:scale-105 hover:bg-indigo-50"
        >
          {user ? 'Go to Dashboard' : 'Get Started'}
        </Link>
      </section>

      <section className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: 'Track Applications',
            text: 'Log companies, roles, dates, and statuses in one secure place.',
          },
          {
            title: 'Visual Analytics',
            text: 'Charts and summaries help you spot momentum and gaps instantly.',
          },
          {
            title: 'Secure & Private',
            text: 'JWT sessions keep your data yours—no exposed passwords in the client.',
          },
        ].map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-slate-900">{f.title}</h3>
            <p className="mt-2 text-slate-600">{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
