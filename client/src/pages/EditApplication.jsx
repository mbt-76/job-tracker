import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../api/axios';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];

export default function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => setVisible(true), []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const { data } = await API.get(`/jobs/${id}`);
        if (!cancelled) {
          reset({
            company: data.company,
            role: data.role,
            jobLink: data.jobLink || '',
            status: data.status,
            appliedDate: data.appliedDate
              ? new Date(data.appliedDate).toISOString().slice(0, 10)
              : '',
            location: data.location || '',
            salary: data.salary || '',
            notes: data.notes || '',
          });
        }
      } catch {
        if (!cancelled) navigate('/applications');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, navigate, reset]);

  const onSubmit = async (data) => {
    const payload = {
      company: data.company,
      role: data.role,
      jobLink: data.jobLink || undefined,
      status: data.status,
      appliedDate: new Date(data.appliedDate).toISOString(),
      location: data.location || undefined,
      salary: data.salary || undefined,
      notes: data.notes || undefined,
    };
    try {
      await API.put(`/jobs/${id}`, payload);
      toast.success('Application updated!');
      navigate('/applications');
    } catch {
      toast.error('Could not update application. Please try again.');
    }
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
      className={`mx-auto max-w-2xl px-4 py-10 transition-opacity duration-500 sm:px-6 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <h1 className="text-2xl font-bold text-slate-900">Edit application</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-slate-700">Company *</label>
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            {...register('company', { required: 'Required' })}
          />
          {errors.company && (
            <p className="mt-1 text-sm text-red-600">{errors.company.message}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-slate-700">Job title / role *</label>
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            {...register('role', { required: 'Required' })}
          />
          {errors.role && (
            <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-slate-700">Job link</label>
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            {...register('jobLink')}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Status *</label>
          <select
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            {...register('status')}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Date applied *</label>
          <input
            type="date"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            {...register('appliedDate', { required: 'Required' })}
          />
          {errors.appliedDate && (
            <p className="mt-1 text-sm text-red-600">{errors.appliedDate.message}</p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Location</label>
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            {...register('location')}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Salary</label>
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            {...register('salary')}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-slate-700">Notes (max 500)</label>
          <textarea
            rows={4}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            {...register('notes', { maxLength: { value: 500, message: 'Max 500 characters' } })}
          />
          {errors.notes && (
            <p className="mt-1 text-sm text-red-600">{errors.notes.message}</p>
          )}
        </div>
        <div className="sm:col-span-2 flex gap-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-indigo-600 px-6 py-2.5 font-semibold text-white transition hover:scale-[1.01] hover:bg-indigo-700 disabled:opacity-60"
          >
            {isSubmitting ? 'Saving…' : 'Update application'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/applications')}
            className="rounded-lg border border-slate-300 px-6 py-2.5 text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
