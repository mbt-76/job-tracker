import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import StatusPieChart from '../components/charts/StatusPieChart';
import TimelineChart from '../components/charts/TimelineChart';
import StatusBadge from '../components/StatusBadge';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => setVisible(true), []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const [statsRes, jobsRes] = await Promise.all([
          API.get('/jobs/stats'),
          API.get('/jobs'),
        ]);
        if (!cancelled) {
          setStats(statsRes.data);
          setJobs(jobsRes.data);
        }
      } catch {
        if (!cancelled) {
          setStats(null);
          setJobs([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const recent = useMemo(() => {
    return [...jobs]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [jobs]);

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`mx-auto max-w-7xl px-4 py-10 transition-opacity duration-500 sm:px-6 lg:px-8 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-1 text-slate-600">Overview of your application pipeline.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Applications', value: stats?.total ?? 0 },
          { label: 'Interviews Scheduled', value: stats?.Interview ?? 0 },
          { label: 'Offers Received', value: stats?.Offer ?? 0 },
          { label: 'Rejected', value: stats?.Rejected ?? 0 },
        ].map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <p className="text-sm font-medium text-slate-500">{c.label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Status distribution</h2>
          <StatusPieChart stats={stats} />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Timeline</h2>
          <TimelineChart jobs={jobs} />
        </div>
      </div>

      <section className="mt-12">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Recent applications</h2>
          <Link
            to="/applications"
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Company</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Role</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Status</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Date applied</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recent.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                    No applications yet.{' '}
                    <Link className="text-indigo-600 hover:underline" to="/applications/add">
                      Add one
                    </Link>
                  </td>
                </tr>
              ) : (
                recent.map((j) => (
                  <tr key={j._id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">
                      {j.company}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{j.role}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <StatusBadge status={j.status} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                      {new Date(j.appliedDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
