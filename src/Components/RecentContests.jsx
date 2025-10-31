import React, { useState } from "react";

const RecentContests = ({ contestData = [] }) => {
  const [showDetails, setShowDetails] = useState(false);
  const toggleDetails = () => setShowDetails((prev) => !prev);

  const lastFiveContests = [...contestData].slice(-5).reverse();

  return (
    <div className="mt-10 flex flex-col items-center">
      {/* Last 5 Contests */}
      <h1 className="text-xl text-center mb-2 font-bold">Contests Stats</h1>
      <div className="bg-slate-300 p-6 rounded-lg mb-6 w-full md:w-[70%] lg:w-[65%]">
        <h2 className="text-xl max-[400px]:text-sm font-bold mb-4">
          Last 5 Contests
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {lastFiveContests.map((contest, index) => (
            <ContestCard key={index} contest={contest} />
          ))}
        </div>
      </div>

      {/* All Contests */}
      <div className="bg-slate-300 max-[400px]:text-sm p-6 rounded-lg w-full md:w-[70%] lg:w-[65%]">
        <h2 className="text-xl max-[400px]:text-sm font-bold mb-4 flex items-center justify-between">
          <span>All Contest Details</span>
          <button
            className="text-gray-600 hover:text-gray-800 transition-colors duration-300"
            onClick={toggleDetails}
          >
            {showDetails ? "Hide" : "Show"}
          </button>
        </h2>
        <p className="text-lg font-semibold mb-4">
          Total Contests: {contestData.length}
        </p>

        {showDetails && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[...contestData].reverse().map((contest, index) => (
              <ContestCard key={index} contest={contest} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ContestCard = ({ contest }) => {
  const isGain = contest.newRating > contest.oldRating;
  return (
    <div className="bg-gray-100 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-lg font-semibold mb-2">{contest.contestName}</h3>
      <p className="text-gray-600">Rank: {contest.rank}</p>
      <p className={`font-semibold ${isGain ? "text-green-500" : "text-red-500"}`}>
        Rating: {contest.oldRating} → {contest.newRating}
      </p>
    </div>
  );
};

export default RecentContests;
