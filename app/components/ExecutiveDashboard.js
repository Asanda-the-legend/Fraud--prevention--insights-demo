"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register chart components (required for Chart.js v4)
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

/**
 * @typedef {Object} FraudData
 * @property {string[]} labels
 * @property {number[]} values
 */

/**
 * @param {{ fraudData: FraudData }} props
 */
export default function ExecutiveDashboard({ fraudData }) {
  const chartData = {
    labels: fraudData.labels,
    datasets: [
      {
        label: "Fraud Flags",
        data: fraudData.values,
        backgroundColor: "rgba(255, 99, 132, 0.6)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Fraud Trends</h2>

      <div className="h-64">
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}