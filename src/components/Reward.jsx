import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import image7 from "../assets/images/image copy 7.png";

const TIERS = [
  {
    name: "Green status",
    subtitle: "Less than 500★ Stars earned each year",
    color: "border-green-700",
    titleColor: "text-green-800",
    benefits: [
      "Free treat on your birthday",
      "Earn 1★ Star per $1 spent",
      "Free Mod Mondays—customize your drink once a month, on us",
      "Early access, personalized offers and games",
      "Bonus Stars for qualifying digital reloads to your Starbucks Card",
      "Double Stars with personal cup",
    ],
  },
  {
    name: "Gold status",
    subtitle: "500+★ Stars earned each year",
    color: "border-yellow-600",
    titleColor: "text-yellow-700",
    benefits: [
      "7 days to redeem your birthday treat",
      "Earn 1.2★ Stars per $1 spent",
      "Stars won’t expire",
      "Free Mod Mondays—customize your drink once a month, on us",
      "Early access, personalized offers and games",
      "Bonus Stars for qualifying digital reloads to your Starbucks Card",
      "Double Stars with personal cup",
      "4 more Double Star Days per year",
    ],
  },
  {
    name: "Reserve status",
    subtitle: "2,500+★ Stars earned each year",
    color: "border-amber-700",
    titleColor: "text-amber-800",
    benefits: [
      "30 days to redeem your birthday treat",
      "Earn 1.7★ Stars per $1 spent",
      "Stars won’t expire",
      "Free Mod Mondays—customize your drink once a month, on us",
      "Early access, personalized offers and games",
      "Bonus Stars for qualifying digital reloads to your Starbucks Card",
      "Double Stars with personal cup",
      "Access to exclusive global coffee experiences",
      "A free personalized Reserve Card to mark your achievement",
      "6 more Double Star Days per year",
    ],
  },
];

export default function Reward() {
  const navigate = useNavigate();

  const [loadingType, setLoadingType] = useState(null);
  const [progress, setProgress] = useState(0);

  const startLoading = (path, type) => {
    if (loadingType) return;

    setLoadingType(type);
    setProgress(0);

    let value = 0;

    const interval = setInterval(() => {
      value += 8;
      setProgress(value);

      if (value >= 100) {
        clearInterval(interval);
      }
    }, 60);

    setTimeout(() => {
      navigate(path);
      setLoadingType(null);
      setProgress(0);
    }, 800);
  };

  return (
    <div>
      {/* ───────── PROGRESS BAR ───────── */}
      {loadingType && (
        <div
          className="fixed top-0 left-0 h-1 bg-green-600 z-50 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      )}

      {/* ───────── TOP BAR ───────── */}
      <div className="w-full bg-[#006242] text-white text-center py-6 px-4 overflow-hidden">
        <h1 className="text-lg md:text-xl font-extrabold">
          Introducing the new Starbucks® Rewards
        </h1>

        <p className="text-sm font-semibold mt-1 whitespace-nowrap overflow-hidden text-ellipsis max-w-full mx-auto tracking-wide">
          With new ways to earn free favorites and more ways than ever to
          celebrate our best customers, it's a great day to be a member.
        </p>
      </div>

      {/* ───────── BANNER ───────── */}
      <div className="w-full min-h-screen flex flex-col md:flex-row bg-[#c0b68e80]">
        {/* LEFT */}
        <div className="w-full md:w-[60%] flex flex-col justify-center items-center text-center text-[#1e3932] px-6 md:px-16 py-12 md:py-0">
          <h1 className="text-sm md:text-[18px] text-[#7a5231] font-extrabold mb-4 tracking-[0.1em]">
            STARBUCKS® REWARDS
          </h1>

          <h2 className="text-2xl md:text-6xl font-bold mb-4 leading-tight">
            Free coffee is just the beginning
          </h2>

          <p className="text-base md:text-lg mb-6 max-w-md text-[#1e3932]/80">
            Join now to start enjoying exclusive benefits and unlocking more of
            what you love.
          </p>

          {/* BUTTON */}
          <button
            onClick={() => startLoading("/join", "join")}
            disabled={loadingType !== null}
            className="px-6 py-2 rounded-full bg-[#006242] text-white text-sm font-semibold hover:bg-[#004d33] transition-all duration-200 active:scale-95"
          >
            {loadingType === "join" ? "Loading..." : "Join now"}
          </button>
        </div>

        {/* RIGHT */}
        <div className="w-full md:w-[40%] flex justify-center items-center p-6 md:p-10">
          <img
            src={image7}
            alt="Coffee"
            className="w-[220px] sm:w-[280px] md:w-[340px] rounded-2xl  object-cover"
          />
        </div>
      </div>

      <div className="w-full py-16 px-6">
        {/* TOP TITLE */}
        <div className="text-center mb-12">
          <h1 className="text-2xl md:text-3xl font-bold text-[#1e3932]">
            How it works
          </h1>
          <p className="text-gray-600 mt-2">
            Start sipping your way to delicious Rewards.
          </p>
        </div>

        {/* 3 COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto text-center">
          {/* ITEM 1 */}
          <div className="flex flex-col items-center">
            <img
              src="https://img.icons8.com/ios/100/8B5E3C/star.png"
              alt="stars"
              className="w-12 mb-4"
            />
            <h2 className="text-lg font-bold text-[#1e3932] mb-2">
              Collect Stars
            </h2>
            <p className="text-gray-600 max-w-xs">
              Earn Stars by making eligible purchases and participating in
              challenges, offers and games.
            </p>
          </div>

          {/* ITEM 2 */}
          <div className="flex flex-col items-center">
            <img
              src="https://img.icons8.com/ios/100/8B5E3C/coffee-to-go.png"
              alt="coffee"
              className="w-12 mb-4"
            />
            <h2 className="text-lg font-bold text-[#1e3932] mb-2">
              Enjoy free treats
            </h2>
            <p className="text-gray-600 max-w-xs">
              Redeem your Stars for free food, drinks and more. Look forward to
              a birthday treat on us every year.
            </p>
          </div>

          {/* ITEM 3 */}
          <div className="flex flex-col items-center">
            <img
              src="https://img.icons8.com/ios/100/8B5E3C/like--v1.png"
              alt="benefits"
              className="w-12 mb-4"
            />
            <h2 className="text-lg font-bold text-[#1e3932] mb-2">
              Unlock benefits
            </h2>
            <p className="text-gray-600 max-w-xs">
              Keep earning Stars to increase your status and help you get to
              free faster. Discover more benefits at every level.
            </p>
          </div>
        </div>
      </div>
          <div className="w-full max-w-5xl mx-auto px-6 py-10 space-y-10">
      <h1 className="text-3xl font-bold text-center">
        Starbucks® Rewards Status
      </h1>

      {TIERS.map((tier, index) => (
        <div
          key={index}
          className={`border-l-4 ${tier.color} bg-white shadow-sm rounded-lg p-6`}
        >
          {/* Header */}
          <div className="mb-4">
            <h2 className={`text-2xl font-bold ${tier.titleColor}`}>
              {tier.name}
            </h2>
            <p className="text-gray-600">{tier.subtitle}</p>
          </div>

          {/* Benefits */}
          <ul className="space-y-2 text-gray-700">
            {tier.benefits.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    </div>
  );
}
