import { useState } from "react";
import Navbar from "./Components/Navbar.jsx";
import SearchBox from "./Components/SearchBox.jsx";
import UserInfo from "./Components/UserInfo.jsx";
import RatingGraph from "./Components/RatingGraph.jsx";
import TagChart from "./Components/TagChart.jsx";
import ProblemStats from "./Components/ProblemStats.jsx";
import RecentContests from "./Components/RecentContests.jsx";

export default function App() {
  const [userInfo, setUserInfo] = useState(null);
  const [userProblems, setUserProblems] = useState(null);
  const [userRatings, setUserRatings] = useState(null);

  const [activeModal, setActiveModal] = useState(null); // which chart is open
  const hasData = userInfo && userProblems && userRatings;

  const closeModal = () => setActiveModal(null);

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center text-gray-900 font-inter">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="w-full max-w-7xl pt-24 px-4 sm:px-6 md:px-10 flex flex-col gap-10 items-center">
        <SearchBox
          setUserInfo={setUserInfo}
          setUserProblems={setUserProblems}
          setUserRatings={setUserRatings}
        />

        {hasData && (
          <div className="w-full flex flex-col gap-8 mt-6">
            {/* User Info */}
            <section className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-md w-full">
              <UserInfo userInfo={userInfo} />
            </section>

            {/* Buttons for Each Chart */}
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <button
                onClick={() => setActiveModal("problemStats")}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                View Problem Stats
              </button>

              <button
                onClick={() => setActiveModal("recentContests")}
                className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
              >
                View Recent Contests
              </button>

              <button
                onClick={() => setActiveModal("tagChart")}
                className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                View Tag Distribution
              </button>

              <button
                onClick={() => setActiveModal("ratingGraph")}
                className="bg-orange-600 text-white px-5 py-2 rounded-lg hover:bg-orange-700 transition"
              >
                View Rating Graph
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full text-center mt-12 pb-6 text-gray-700 text-xs sm:text-sm font-semibold border-t border-gray-300 pt-4">
        © 2025 by <span className="text-blue-700 font-bold">Lokesh Vaishnav</span>
        <br className="sm:hidden" />
        All rights reserved. <br />
        <span className="text-gray-600">Made with ❤️ and clean code.</span>
      </footer>

      {/* === Modal Popups === */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-[90%] lg:w-[70%] max-h-[90vh] overflow-y-auto p-6 relative">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 text-2xl font-bold"
            >
              &times;
            </button>

            {/* Modal Content */}
            {activeModal === "problemStats" && (
              <>
                <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">
                  Problem Statistics
                </h2>
                <ProblemStats problemData={userProblems} />
              </>
            )}

            {activeModal === "recentContests" && (
              <>
                <h2 className="text-2xl font-bold mb-4 text-center text-green-700">
                  Recent Contests
                </h2>
                <RecentContests contestData={userRatings} />
              </>
            )}

            {activeModal === "tagChart" && (
              <>
                <h2 className="text-2xl font-bold mb-4 text-center text-purple-700">
                  Tag Distribution
                </h2>
                <TagChart userProblems={userProblems} />
              </>
            )}

            {activeModal === "ratingGraph" && (
              <>
                <h2 className="text-2xl font-bold mb-4 text-center text-orange-700">
                  Rating Progress Graph
                </h2>
                <div className="h-[500px]">
                  <RatingGraph
                    userRatings={userRatings}
                    name={`${userInfo.firstName ?? ""} ${userInfo.lastName ?? ""}`}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
