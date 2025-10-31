import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const RatingGraph = ({ userRatings = [], name = "User" }) => {
  if (!userRatings || userRatings.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-10">
        No rating data available.
      </div>
    );
  }

  const labels = userRatings.map((r, i) => r.contestName || `Contest ${i + 1}`);
  const ratings = userRatings.map((r) => r.newRating);

  const data = {
    labels,
    datasets: [
      {
        label: `${name}'s Rating Progress`,
        data: ratings,
        borderColor: "#2563EB", // blue-600
        backgroundColor: "rgba(37, 99, 235, 0.2)",
        tension: 0.35,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 8,
        pointBackgroundColor: "#1E3A8A",
        pointBorderColor: "#fff",
        pointHoverBorderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // important for proper height
    animation: { duration: 1000, easing: "easeInOutQuart" },
    plugins: {
      legend: { position: "top", labels: { color: "#1E293B", font: { size: 14, weight: "bold" } } },
      tooltip: {
        backgroundColor: "rgba(15,23,42,0.95)",
        titleColor: "#fff",
        bodyColor: "#E2E8F0",
        borderColor: "#3B82F6",
        borderWidth: 1,
        padding: 10,
        callbacks: { label: (ctx) => `Rating: ${ctx.raw}` },
      },
    },
    scales: {
      x: {
        title: { display: true, text: "Contests", color: "#0f172a", font: { size: 14, weight: "bold" } },
        ticks: { color: "#475569", maxRotation: 45, minRotation: 0, font: { size: 12 } },
        grid: { color: "rgba(203,213,225,0.3)" },
      },
      y: {
        title: { display: true, text: "Rating", color: "#0f172a", font: { size: 14, weight: "bold" } },
        ticks: { color: "#475569", stepSize: 100, font: { size: 12 } },
        grid: { color: "rgba(203,213,225,0.3)" },
        beginAtZero: false,
      },
    },
  };

  return (
    <section className="flex flex-col justify-center items-center mt-12 px-3 sm:px-6 w-full">
      <h2 className="text-2xl md:text-3xl font-extrabold mb-5 text-center text-blue-700 tracking-tight">
        Rating Progress
      </h2>

      <div className="w-full lg:w-[70%] h-[500px] sm:h-[450px] md:h-[500px] bg-white rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-200">
        <Line data={data} options={options} />
      </div>

      <p className="mt-3 text-sm text-gray-600 italic text-center">
        Visualizing your Codeforces journey 🚀
      </p>
    </section>
  );
};

export default RatingGraph;
