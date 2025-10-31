import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import code from "/code.svg";

const SearchBox = ({ setUserInfo, setUserRatings, setUserProblems }) => {
  const searchInputRef = useRef(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [showError, setShowError] = useState(false);
  const [loader, setLoader] = useState(false);
  const [recentHandles, setRecentHandles] = useState([]);
  const abortControllerRef = useRef(new AbortController());

  // 🧠 Load recent searches
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("recentHandles")) || [];
    setRecentHandles(saved);
  }, []);

  const saveHandle = (handle) => {
    const updated = [handle, ...recentHandles.filter((h) => h !== handle)].slice(0, 5);
    localStorage.setItem("recentHandles", JSON.stringify(updated));
    setRecentHandles(updated);
  };

  // ✅ Response validation
  const validateResponse = async (response) => {
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      const text = await response.text();
      throw new Error(`API returned non-JSON response: ${text.slice(0, 50)}...`);
    }
    const data = await response.json();
    if (data.status !== "OK") throw new Error(data.comment || "Unknown API error");
    return data;
  };

  // 🔍 Search logic
  const handleSearch = async (e, handleFromClick) => {
    e?.preventDefault();
    const searchValue = (handleFromClick || searchInputRef.current.value.trim()).toLowerCase();
    if (!searchValue) return;

    // Abort previous
    abortControllerRef.current.abort();
    abortControllerRef.current = new AbortController();

    // Reset states
    setLoader(true);
    setShowError(false);
    setUserInfo(null);
    setUserRatings(null);
    setUserProblems(null);

    try {
      const API_BASE = import.meta.env.VITE_CF_BASE_URL;
      if (!API_BASE || !API_BASE.startsWith("http")) {
        throw new Error("API endpoint misconfigured. Check environment variables.");
      }

      const timeoutId = setTimeout(() => abortControllerRef.current.abort(), 10000);

      // 🧩 Fetch all data in parallel
      const [infoRes, ratingRes, statusRes] = await Promise.all([
        fetch(`${API_BASE}user.info?handles=${searchValue}`, { signal: abortControllerRef.current.signal }),
        fetch(`${API_BASE}user.rating?handle=${searchValue}`, { signal: abortControllerRef.current.signal }),
        fetch(`${API_BASE}user.status?handle=${searchValue}`, { signal: abortControllerRef.current.signal }),
      ]);

      const [infoData, ratingData, statusData] = await Promise.all([
        validateResponse(infoRes),
        validateResponse(ratingRes),
        validateResponse(statusRes),
      ]);

      // ✅ Set states
      setUserInfo(infoData.result[0]);
      setUserRatings(ratingData.result);
      setUserProblems(statusData.result);

      saveHandle(searchValue);
      clearTimeout(timeoutId);
      setLoader(false);
    } catch (error) {
      setLoader(false);
      let message = "Failed to fetch data";
      if (error.name === "AbortError") message = "Request cancelled or timed out";
      else if (error.message.includes("non-JSON"))
        message = "Invalid response from Codeforces (API might be down or rate-limited)";
      else message = error.message;

      setErrorMessage(message);
      setShowError(true);
    }
  };

  return (
    <motion.div
      className="flex justify-center items-center mt-6"
      whileTap={{ scale: 0.98 }}
    >
      <form onSubmit={handleSearch} className="w-[90%] lg:max-w-[50%]">
        <div className="relative">
          {/* 🔍 Search icon */}
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg
              className="w-4 h-4 text-yellow-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
              />
            </svg>
          </div>

          {/* 🧾 Input */}
          <input
            type="search"
            className="block w-full p-4 ps-10 font-semibold text-blue-900 border-2 border-black rounded-lg bg-gray-50"
            placeholder="Enter Codeforces Handle"
            ref={searchInputRef}
          />
          <button
            type="submit"
            className="max-[300px]:hidden text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:outline-none font-medium rounded-lg text-sm px-4 py-2"
          >
            Search
          </button>
        </div>

        {/* 🕓 Recent searches */}
        {recentHandles.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {recentHandles.map((h) => (
              <button
                key={h}
                onClick={(e) => handleSearch(e, h)}
                className="text-sm px-3 py-1 bg-yellow-200 hover:bg-yellow-300 rounded-full text-blue-800 font-semibold transition"
              >
                {h}
              </button>
            ))}
          </div>
        )}

        {/* ⚠️ Error message */}
        {showError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 p-3 rounded-md bg-red-100 border border-red-600 text-red-700 font-semibold relative"
          >
            {errorMessage}
            <button
              onClick={() => setShowError(false)}
              className="absolute top-1 right-2 text-red-800 font-bold"
            >
              ✖
            </button>
          </motion.div>
        )}

        {/* ⏳ Loader */}
        {loader && (
          <div className="flex flex-col justify-center items-center mt-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full mb-5"
            />
            <img
              src={code}
              alt="loading"
              className="w-44 mb-4 rounded-full object-cover"
            />
            <div className="text-orange-700 font-bold text-2xl mb-10">
              Loading...
            </div>
          </div>
        )}
      </form>
    </motion.div>
  );
};

export default SearchBox;
