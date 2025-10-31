import React, { useMemo } from "react";
import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

// 🎨 Color palette
const COLORS = [
  "#2563EB", "#9333EA", "#E11D48", "#059669", "#F59E0B",
  "#14B8A6", "#6366F1", "#84CC16", "#EC4899", "#0EA5E9",
  "#7C3AED", "#F97316", "#22C55E", "#EF4444", "#3B82F6",
  "#A855F7", "#10B981", "#FACC15", "#FB7185", "#38BDF8",
];
const pickColor = (i) => COLORS[i % COLORS.length];

// 🧩 Helper functions
const refineData = (data) => {
  const tagCounts = {};
  data.forEach((p) => {
    if (p.verdict !== "OK") return;
    (p.problem.tags || []).forEach((t) => {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });
  return Object.fromEntries(Object.entries(tagCounts).sort((a, b) => b[1] - a[1]));
};

const refineRating = (data) => {
  const ratingCounts = {};
  data.forEach((p) => {
    if (p.verdict !== "OK" || !p.problem?.rating) return;
    ratingCounts[p.problem.rating] = (ratingCounts[p.problem.rating] || 0) + 1;
  });
  return Object.fromEntries(Object.entries(ratingCounts).sort((a, b) => a[0] - b[0]));
};

const getAccuracy = (data) => {
  const total = data.length;
  const accepted = data.filter((p) => p.verdict === "OK").length;
  return { accepted, total, accuracy: total ? ((accepted / total) * 100).toFixed(2) : 0 };
};

const TagChart = ({ userProblems = [] }) => {
  const { tagsChart, ratingsChart, pieChart } = useMemo(() => {
    const tagData = refineData(userProblems);
    const ratingData = refineRating(userProblems);
    const { accepted, total, accuracy } = getAccuracy(userProblems);

    return {
      tagsChart: {
        labels: Object.keys(tagData),
        datasets: [
          {
            label: "Solved by Tag",
            data: Object.values(tagData),
            backgroundColor: Object.keys(tagData).map((_, i) => pickColor(i)),
            borderRadius: 6,
          },
        ],
      },
      ratingsChart: {
        labels: Object.keys(ratingData),
        datasets: [
          {
            label: "Solved by Rating",
            data: Object.values(ratingData),
            backgroundColor: Object.keys(ratingData).map((_, i) => pickColor(i)),
            borderRadius: 6,
          },
        ],
      },
      pieChart: {
        labels: ["Accepted", "Wrong Answer"],
        datasets: [
          {
            data: [accepted, total - accepted],
            backgroundColor: ["#16A34A", "#DC2626"],
            borderWidth: 2,
          },
        ],
        accuracy,
        total,
      },
    };
  }, [userProblems]);

  // Common chart options
  const barOptions = {
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: "#1E293B", titleColor: "#fff", bodyColor: "#E2E8F0" },
    },
    responsive: true,
    scales: {
      x: {
        ticks: { color: "#374151", font: { size: 12 } },
        grid: { display: false },
      },
      y: {
        ticks: { color: "#374151", font: { size: 12 } },
        grid: { color: "#E5E7EB" },
      },
    },
  };

  return (
    <div className="flex flex-col gap-16 items-center w-full px-2 sm:px-4 md:px-10">
      {/* Rating Distribution */}
      <div className="flex flex-col items-center w-full">
        <h1 className="text-2xl font-extrabold text-gray-800 mb-4">
          📊 Problem Ratings
        </h1>
        <div className="w-full lg:w-3/4 xl:w-2/3 bg-white p-5 rounded-2xl shadow-md">
          <Bar data={ratingsChart} options={barOptions} />
        </div>
      </div>

      {/* Tag Distribution */}
      <div className="flex flex-col items-center w-full">
        <h1 className="text-2xl font-extrabold text-gray-800 mb-4">
          🏷️ Tag Distribution
        </h1>
        <div className="w-full lg:w-3/4 xl:w-2/3 bg-white p-5 rounded-2xl shadow-md">
          <Bar data={tagsChart} options={barOptions} />
        </div>
      </div>

      {/* Accuracy Pie Chart */}
      <div className="flex flex-col items-center mt-5 mb-10 gap-4">
        <h1 className="text-2xl font-extrabold text-gray-800 mb-2">
          🎯 Accuracy Overview
        </h1>
        <div className="w-[70%] sm:w-[50%] md:w-[30%] bg-white p-4 rounded-2xl shadow-md">
          <Pie data={pieChart} />
        </div>
        <div className="text-center text-gray-700 text-sm sm:text-base font-medium">
          <p>Total Submissions: <span className="font-semibold">{pieChart.total}</span></p>
          <p>Accuracy: <span className="text-green-600 font-bold">{pieChart.accuracy}%</span></p>
        </div>
      </div>
    </div>
  );
};

export default TagChart;
