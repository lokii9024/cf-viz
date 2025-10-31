import React from "react";
import { motion } from "framer-motion";

const UserInfoGrid = ({ userInfo }) => {
  if (!userInfo) {
    return (
      <div className="flex justify-center items-center text-gray-400 h-32">
        Loading user info...
      </div>
    );
  }

  const colors = ["#60A5FA", "#22D3EE", "#FBBF24", "#34D399"];
  const getColor = () => colors[Math.floor(Math.random() * colors.length)];

  const link = `https://codeforces.com/profile/${userInfo.handle}`;

  return (
    <div className="flex flex-col items-center justify-center w-full md:w-[80%] lg:w-[70%] mx-auto my-10">
      {/* Profile Image + Name */}
      <motion.div
        className="flex flex-col items-center py-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <a href={link} target="_blank" rel="noopener noreferrer">
          <img
            src={userInfo.titlePhoto}
            alt="Avatar"
            className="h-28 sm:h-40 rounded-full border-4 border-blue-500 shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </a>

        <h2
          className="text-2xl sm:text-3xl font-bold mt-4 underline text-center"
          style={{ color: getColor() }}
        >
          <a href={link} target="_blank" rel="noopener noreferrer">
            {userInfo.firstName || ""} {userInfo.lastName || ""}
          </a>
        </h2>
        <p className="text-gray-400 text-sm mt-1">@{userInfo.handle}</p>
      </motion.div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {/* Personal Info */}
        <motion.div
          className="bg-[#1e293b] text-gray-200 rounded-xl shadow-md p-5 hover:shadow-blue-500/30 transition-shadow"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-lg font-bold mb-3 text-center text-blue-400">
            Personal Info
          </h3>
          <div className="space-y-2 text-md">
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">Name:</span>{" "}
              {userInfo.firstName || "N/A"} {userInfo.lastName || ""}
            </p>
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">City:</span>{" "}
              {userInfo.city || "Unknown"}
            </p>
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">Country:</span>{" "}
              {userInfo.country || "Unknown"}
            </p>
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">
                Organization:
              </span>{" "}
              {userInfo.organization || "—"}
            </p>
          </div>
        </motion.div>

        {/* Codeforces Info */}
        <motion.div
          className="bg-[#1e293b] text-gray-200 rounded-xl shadow-md p-5 hover:shadow-green-500/30 transition-shadow"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-lg font-bold mb-3 text-center text-green-400">
            Codeforces Info
          </h3>
          <div className="space-y-2 text-md">
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">Handle:</span>{" "}
              {userInfo.handle}
            </p>
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">Rating:</span>{" "}
              {userInfo.rating || "Unrated"}
            </p>
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">Max Rating:</span>{" "}
              {userInfo.maxRating || "N/A"}
            </p>
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">Rank:</span>{" "}
              {userInfo.rank || "—"}
            </p>
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">Max Rank:</span>{" "}
              {userInfo.maxRank || "—"}
            </p>
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">
                Friends of Count:
              </span>{" "}
              {userInfo.friendOfCount || 0}
            </p>
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">
                Registration Time:
              </span>{" "}
              {new Date(
                userInfo.registrationTimeSeconds * 1000
              ).toLocaleString()}
            </p>
            <p style={{ color: getColor() }}>
              <span className="font-semibold text-gray-300">Last Online:</span>{" "}
              {new Date(
                userInfo.lastOnlineTimeSeconds * 1000
              ).toLocaleString()}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default UserInfoGrid;
