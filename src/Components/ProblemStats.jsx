import React, { useState, useEffect } from "react";

const ProblemStats = ({ problemData = [] }) => {
  const [stats, setStats] = useState({
    week: {},
    month: {},
  });

  useEffect(() => {
    if (!Array.isArray(problemData) || problemData.length === 0) return;

    const computeStats = (days) => {
      const now = Date.now() / 1000;
      const cutoff = now - days * 24 * 60 * 60;
      const recent = problemData.filter((p) => p.creationTimeSeconds >= cutoff);

      const uniqueProblems = new Set();
      const ratings = [];
      const activeDays = new Set();

      recent.forEach((p) => {
        const key = `${p.problem.contestId}-${p.problem.index}`;
        if (!uniqueProblems.has(key)) {
          uniqueProblems.add(key);
          const rating = p.problem?.rating;
          if (typeof rating === "number" && isFinite(rating)) ratings.push(rating);
        }
        activeDays.add(new Date(p.creationTimeSeconds * 1000).toDateString());
      });

      const avgRating =
        ratings.length > 0
          ? (ratings.reduce((sum, r) => sum + r, 0) / ratings.length).toFixed(2)
          : 0;

      return {
        avgRating,
        submissions: recent.length,
        uniqueProblems: uniqueProblems.size,
        activeDays: activeDays.size,
      };
    };

    setStats({
      week: computeStats(7),
      month: computeStats(30),
    });
  }, [problemData]);

  const StatCard = ({ title, data }) => (
    <div className="bg-slate-300 p-4 rounded-lg shadow">
      <h2 className="text-xl text-center font-bold mb-3">{title}</h2>
      <div className="flex flex-col gap-1 text-sm font-semibold">
        <p>Average Rating: {data.avgRating}</p>
        <p>Number of Submissions: {data.submissions}</p>
        <p>Problems Tried: {data.uniqueProblems}</p>
        <p>Active Days: {data.activeDays}</p>
      </div>
    </div>
  );

  return (
    <div className="mt-10 flex flex-col items-center w-full sm:w-[75%] lg:w-[65%]">
      <h1 className="text-2xl text-center mb-6 font-bold">Problem Statistics</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
        <StatCard title="Past Week" data={stats.week} />
        <StatCard title="Past Month" data={stats.month} />
      </div>
    </div>
  );
};

export default ProblemStats;
