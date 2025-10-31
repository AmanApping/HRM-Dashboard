"use client";

import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register all needed components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Bar_chart({ menu__ }) {
  // --- 1️⃣ Regular Line Chart ---
  const lineData = {
    labels: ["January", "February", "March", "April", "May", "June", "July"],
    datasets: [
      {
        label: "Sales 2025",
        data: [65, 59, 80, 81, 56, 55, 40],
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      title: { display: true, text: "Chart.js Line Chart" },
    },
  };

  // --- 2️⃣ Stacked Line/Bar Chart ---
  const stackedData = {
    labels: ["Q1", "Q2", "Q3", "Q4"],
    datasets: [
      {
        type: "bar" as const,
        label: "Revenue",
        data: [300, 500, 400, 700],
        backgroundColor: "rgba(54, 162, 235, 0.6)",
      },
      {
        type: "line" as const,
        label: "Profit",
        data: [100, 200, 150, 300],
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const stackedOptions = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Chart.js Stacked Line/Bar Chart",
      },
      legend: {
        position: "top" as const,
      },
    },
    scales: {
      y: { stacked: true },
    },
  };

  return (
    <div className="space-y-8 my-6">
        <Bar data={stackedData} options={stackedOptions} />
    </div>
  );
}
