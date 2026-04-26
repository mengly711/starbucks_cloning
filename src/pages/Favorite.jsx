import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import image5 from "../assets/images/image copy 5.png";

export default function Previous() {
  const navigate = useNavigate();
  const [loadingType, setLoadingType] = useState(null);
  const [progress, setProgress] = useState(0);

  const startLoading = (path, type) => {
    if (loadingType) return;

    setLoadingType(type);
    setProgress(20);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return prev;
        }
        return prev + 10;
      });
    }, 120);

    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      navigate(path);

      setTimeout(() => {
        setLoadingType(null);
        setProgress(0);
      }, 300);
    }, 900);
  };

  return (
    <div className="min-h-screen w-full flex items-start md:justify-center bg-white">
      {/* Progress Bar */}
      {loadingType && (
        <div
          className="fixed top-0 left-0 h-1 bg-green-600 z-50 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      )}

      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg px-5 sm:px-8 pt-6 pb-10">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E3932] mb-8 sm:mb-10">
          Favorite
        </h1>

       <img src={image5} alt="Favorite"  className="w-36 h-36 sm:w-48 sm:h-48 md:w-52 md:h-52"/>

        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E3932] leading-tight mb-3 mt-10">
           Save your favorite mixes
          </h2>
          <p className="text-[15px] sm:text-base text-gray-500 leading-relaxed tracking-[0.02em]">
           Use the heart to save customizations. Your favorites will appear here to order again.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => startLoading("/login", "login")}
            disabled={loadingType !== null}
            className="flex-1 sm:flex-none flex items-center justify-center h-9 sm:h-10 px-5 sm:px-6 rounded-full border border-black text-sm font-semibold tracking-wide hover:bg-gray-100 transition-all duration-200 disabled:opacity-50"
          >
            {loadingType === "login" ? "Loading..." : "Sign in"}
          </button>

          <button
            onClick={() => startLoading("/join", "join")}
            disabled={loadingType !== null}
            className="flex-1 sm:flex-none flex items-center justify-center h-9 sm:h-10 px-5 sm:px-6 rounded-full bg-black text-white text-sm font-semibold tracking-wide hover:bg-gray-800 transition-all duration-200 disabled:opacity-50"
          >
            {loadingType === "join" ? "Loading..." : "Join now"}
          </button>
        </div>
      </div>
    </div>
  );
}