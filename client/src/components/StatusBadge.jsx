const styles = {
  Applied: 'bg-blue-100 text-blue-800 border-blue-200',
  Interview: 'bg-amber-100 text-amber-900 border-amber-200',
  Offer: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Rejected: 'bg-red-100 text-red-800 border-red-200',
  Withdrawn: 'bg-slate-100 text-slate-700 border-slate-200',
};

export default function StatusBadge({ status }) {
  const cls = styles[status] || styles.Applied;
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${cls}`}
    >
      {status}
    </span>
  );
}
