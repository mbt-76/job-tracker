import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const labels = ['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];

const colors = {
  Applied: '#3b82f6',
  Interview: '#f59e0b',
  Offer: '#10b981',
  Rejected: '#ef4444',
  Withdrawn: '#64748b',
};

export default function StatusPieChart({ stats }) {
  if (!stats) return null;
  const dataValues = labels.map((k) => stats[k] ?? 0);
  const backgroundColor = labels.map((k) => colors[k]);

  const data = {
    labels,
    datasets: [
      {
        data: dataValues,
        backgroundColor,
        borderWidth: 1,
        borderColor: '#ffffff',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  return (
    <div className="h-64 sm:h-72">
      <Doughnut data={data} options={options} />
    </div>
  );
}
