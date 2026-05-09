import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function ManageUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => setVisible(true), []);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/admin/users');
      setUsers(data);
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const patchRole = async (id, role) => {
    const { data } = await API.patch(`/admin/users/${id}/role`, { role });
    setUsers((prev) => prev.map((u) => (u._id === id ? data : u)));
  };

  const patchStatus = async (id) => {
    const { data } = await API.patch(`/admin/users/${id}/status`);
    setUsers((prev) => prev.map((u) => (u._id === id ? data : u)));
  };

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`mx-auto max-w-6xl px-4 py-10 transition-opacity duration-500 sm:px-6 lg:px-8 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <h1 className="text-3xl font-bold text-slate-900">Manage users</h1>
      <p className="mt-1 text-slate-600">Change roles and activation status.</p>

      <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Name</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Email</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Role</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Status</th>
              <th className="px-4 py-3 text-right font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((u) => {
              const idStr = u._id?.toString?.() ?? String(u._id);
              const disabled = String(currentUser?.id) === String(idStr);
              return (
                <tr key={idStr} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900">{u.name}</td>
                  <td className="px-4 py-3 text-slate-700">{u.email}</td>
                  <td className="px-4 py-3">
                    <select
                      disabled={disabled}
                      value={u.role}
                      onChange={(e) => patchRole(idStr, e.target.value)}
                      className="rounded border border-slate-300 px-2 py-1 text-sm disabled:cursor-not-allowed disabled:bg-slate-100"
                    >
                      <option value="user">user</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        u.isActive
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {u.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => patchStatus(idStr)}
                      className="text-sm font-medium text-indigo-600 hover:underline disabled:cursor-not-allowed disabled:text-slate-400"
                    >
                      Toggle status
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
