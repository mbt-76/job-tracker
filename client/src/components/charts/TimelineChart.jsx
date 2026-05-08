import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function TimelineChart({ jobs }) {
  const buckets = {};
  if (Array.isArray(jobs)) {
    jobs.forEach((job) => {
      const d = new Date(job.appliedDate);
      if (Number.isNaN(d.getTime())) return;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      buckets[key] = (buckets[key] || 0) + 1;
    });
  }
  const keys = Object.keys(buckets).sort();
  const counts = keys.map((k) => buckets[k]);

  const data = {
    labels: keys,
    datasets: [
      {
        label: 'Applications',
        data: counts,
        backgroundColor: 'rgba(79, 70, 229, 0.65)',
        borderColor: 'rgb(67, 56, 202)',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'Applications by month',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  if (keys.length === 0) {
    return (
      <p className="text-sm text-slate-500">Add applications to see timeline data.</p>
    );
  }

  return (
    <div className="h-64 sm:h-72">
      <Bar data={data} options={options} />
    </div>
  );
}
