import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => setVisible(true), []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await API.get('/admin/users');
        if (!cancelled) setUsers(data);
      } catch {
        if (!cancelled) setUsers([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const { total, active, inactive } = useMemo(() => {
    const activeCount = users.filter((u) => u.isActive).length;
    return {
      total: users.length,
      active: activeCount,
      inactive: users.length - activeCount,
    };
  }, [users]);

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`mx-auto max-w-4xl px-4 py-10 transition-opacity duration-500 sm:px-6 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <h1 className="text-3xl font-bold text-slate-900">Admin dashboard</h1>
      <p className="mt-1 text-slate-600">High-level metrics for your platform.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          <p className="text-sm font-medium text-slate-500">Total users</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{total}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          <p className="text-sm font-medium text-slate-500">Active</p>
          <p className="mt-2 text-3xl font-bold text-emerald-700">{active}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          <p className="text-sm font-medium text-slate-500">Inactive</p>
          <p className="mt-2 text-3xl font-bold text-slate-700">{inactive}</p>
        </div>
      </div>

      <Link
        to="/admin/users"
        className="mt-10 inline-flex rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow transition hover:scale-[1.02] hover:bg-indigo-700"
      >
        Manage users →
      </Link>
    </div>
  );
}
