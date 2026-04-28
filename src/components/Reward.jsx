import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import image7 from "../assets/images/image copy 7.png";

const TIERS = [
  {
    name: "Green",
    stars: "Less than 500★ / year",
    subtitle: "Your journey starts here",
    bg: "#1e3932",
    checkColor: "#cba258",
    badgeBg: "rgba(255,255,255,0.18)",
    benefits: [
      "Free treat on your birthday",
      "Earn 1★ Star per $1 spent",
      "Free Mod Mondays — customize your drink once a month, on us",
      "Early access, personalized offers and games",
      "Bonus Stars for qualifying digital reloads",
      "Double Stars with personal cup",
    ],
  },
  {
    name: "Gold",
    stars: "500+★ / year",
    subtitle: "Loyal sips, golden perks",
    bg: "#745a28",
    checkColor: "#f5d78e",
    badgeBg: "rgba(255,255,255,0.18)",
    benefits: [
      "7 days to redeem your birthday treat",
      "Earn 1.2★ Stars per $1 spent",
      "Stars won't expire",
      "Free Mod Mondays — customize your drink once a month, on us",
      "Early access, personalized offers and games",
      "Bonus Stars for qualifying digital reloads",
      "Double Stars with personal cup",
      "4 more Double Star Days per year",
    ],
  },
  {
    name: "Reserve",
    stars: "2,500+★ / year",
    subtitle: "Our most devoted regulars",
    bg: "#00635a",
    checkColor: "#7de8d8",
    badgeBg: "rgba(255,255,255,0.22)",
    benefits: [
      "30 days to redeem your birthday treat",
      "Earn 1.7★ Stars per $1 spent",
      "Stars won't expire",
      "Free Mod Mondays — customize your drink once a month, on us",
      "Early access, personalized offers and games",
      "Bonus Stars for qualifying digital reloads",
      "Double Stars with personal cup",
      "Access to exclusive global coffee experiences",
      "A free personalized Reserve Card",
      "6 more Double Star Days per year",
    ],
  },
];

const SirenLogo = () => (
  <svg
    width="90"
    height="90"
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{
      position: "absolute",
      right: 16,
      top: 16,
      opacity: 0.13,
      pointerEvents: "none",
    }}
  >
    <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="3" />
    <circle cx="50" cy="50" r="36" stroke="white" strokeWidth="1.5" />
    <ellipse cx="50" cy="38" rx="10" ry="13" fill="white" />
    <path d="M30 62 Q50 80 70 62" stroke="white" strokeWidth="2" fill="none" />
    <path d="M26 55 Q20 65 28 72" stroke="white" strokeWidth="2" fill="none" />
    <path d="M74 55 Q80 65 72 72" stroke="white" strokeWidth="2" fill="none" />
  </svg>
);

const StarIcon = ({ color }) => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill={color}
    style={{ flexShrink: 0 }}
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const CheckIcon = ({ color }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    style={{ flexShrink: 0, marginTop: 2 }}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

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
      if (value >= 100) clearInterval(interval);
    }, 60);
    setTimeout(() => {
      navigate(path);
      setLoadingType(null);
      setProgress(0);
    }, 800);
  };

  return (
    <div style={{ fontFamily: "'Lato', sans-serif" }}>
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
            className="w-[220px] sm:w-[280px] md:w-[340px] rounded-2xl object-cover"
          />
        </div>
      </div>

      {/* ───────── HOW IT WORKS ───────── */}
      <div className="w-full py-16 px-6 ">
        <div className="text-center mb-12 ">
          <h1 className="text-2xl md:text-3xl font-bold text-[#1e3932]">
            How it works
          </h1>
          <p className="text-gray-600 mt-2">
            Start sipping your way to delicious Rewards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto text-center">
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

      {/* ───────── TIER CARDS ───────── */}
      <div className="w-full  py-16 px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1e3932]">
           Get rewarded for your routine
          </h2>
          <p className="text-gray-600 mt-2">
            As your status grows, so do your benefits.
          </p>
        </div>

        {/* Row of cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
            alignItems: "stretch",
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 20,
                padding: "28px 24px 24px",
                background: tier.bg,
                color: "#fff",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Background circles */}
              <div
                style={{
                  position: "absolute",
                  right: -40,
                  top: -40,
                  width: 200,
                  height: 200,
                  borderRadius: "50%",
                  background: "#fff",
                  opacity: 0.08,
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  right: 40,
                  bottom: -60,
                  width: 150,
                  height: 150,
                  borderRadius: "50%",
                  background: "#fff",
                  opacity: 0.06,
                  pointerEvents: "none",
                }}
              />

              <SirenLogo />

              {/* Stars badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: tier.badgeBg,
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: 20,
                  padding: "4px 12px",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.03em",
                  marginBottom: 16,
                  width: "fit-content",
                }}
              >
                <StarIcon color="#cba258" />
                {tier.stars}
              </div>

              {/* Tier name & subtitle */}
              <p
                style={{
                  fontSize: 26,
                  fontWeight: 900,
                  letterSpacing: "-0.5px",
                  margin: "0 0 4px",
                }}
              >
                {tier.name}
              </p>
              <p
                style={{
                  fontSize: 13,
                  opacity: 0.7,
                  margin: "0 0 18px",
                  letterSpacing: "0.02em",
                }}
              >
                {tier.subtitle}
              </p>

              {/* Divider */}
              <div
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.2)",
                  marginBottom: 16,
                }}
              />

              {/* Benefits */}
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  position: "relative",
                  zIndex: 1,
                  flex: 1,
                }}
              >
                {tier.benefits.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      fontSize: 14,
                      lineHeight: 1.45,
                    }}
                  >
                    <CheckIcon color={tier.checkColor} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p
          style={{
            fontSize: 11,
            color: "#aaa",
            textAlign: "center",
            marginTop: 20,
          }}
        >
          *Stars & benefits subject to change. See full terms at
          starbucks.com/rewards.
        </p>
      </div>
    </div>
  );
}
