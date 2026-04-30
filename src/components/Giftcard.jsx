import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import image8 from "../assets/cardimages/image copy 8.png";
import image9 from "../assets/cardimages/image copy 9.png";
import image10 from "../assets/cardimages/image copy 10.png";
import image11 from "../assets/cardimages/image copy 11.png";
import image12 from "../assets/cardimages/image copy 12.png";
import image13 from "../assets/cardimages/image copy 13.png";
import image14 from "../assets/cardimages/image copy 14.png";
import card0 from "../assets/cardimages/birthday0.png";
import card1 from "../assets/cardimages/birthday1.png";
import card2 from "../assets/cardimages/birthday2.png";
import card3 from "../assets/cardimages/thankyou0.png";
import card4 from "../assets/cardimages/thankyou1.png";

import icon from "../assets/images/leftandright.png";
import logo from "../assets/images/logo.png";

// ── CARD COMPONENT ─────────────────────────────
function Card({ img, label, onClick, className = "" }) {
  return (
    <div
      onClick={onClick}
      className={`
        relative flex-shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer
        transition-all duration-500 ease-out group
        hover:-translate-y-2 sm:hover:-translate-y-3
        hover:shadow-[0_-5px_15px_rgba(0,0,0,0.25)]
        w-[220px] h-[140px]
        sm:w-[260px] sm:h-[165px]
        md:w-[300px] md:h-[190px]
        ${className}
      `}
    >
      <img
        src={img}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        alt={label || "gift card"}
      />
      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition duration-500" />
    </div>
  );
}

// ── CHECK BALANCE MODAL ─────────────────────────
function CheckBalanceModal({ onClose }) {
  const [cardNumber, setCardNumber] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const handleSubmit = () => {
    if (
      cardNumber.replace(/\s/g, "").length >= 16 &&
      securityCode.length >= 4
    ) {
      setSubmitted(true);
    }
  };

  const isValid =
    cardNumber.replace(/\s/g, "").length >= 16 && securityCode.length >= 4;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm px-0 sm:px-4">
      <div
        className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-md overflow-hidden"
        style={{
          animation: "modalPop 0.25s cubic-bezier(0.34,1.56,0.64,1) both",
        }}
      >
        <style>{`
          @keyframes modalPop {
            from { opacity: 0; transform: scale(0.95) translateY(20px); }
            to   { opacity: 1; transform: scale(1) translateY(0); }
          }
          @keyframes fadeSlide {
            from { opacity: 0; transform: translateY(10px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          .fade-slide { animation: fadeSlide 0.3s ease both; }
        `}</style>

        {/* Drag handle on mobile */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-gray-300" />
        </div>

        {/* Header */}
        <div className="bg-[#1e3932] px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between">
          <div>
            <p className="text-[#cba258] text-xs font-bold uppercase tracking-widest mb-1">
              Starbucks
            </p>
            <h2 className="text-white text-lg sm:text-xl font-bold">
              Check Gift Card Balance
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors text-3xl leading-none pb-1"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="px-6 sm:px-8 py-6 sm:py-7">
          {!submitted ? (
            <div className="fade-slide">
              <p className="text-gray-500 text-sm mb-5 sm:mb-6">
                Enter your card details below to check your remaining balance.
              </p>

              {/* Card Number */}
              <div className="mb-4 sm:mb-5">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Card Number
                </label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="0000 0000 0000 0000"
                    value={cardNumber}
                    onChange={(e) =>
                      setCardNumber(formatCardNumber(e.target.value))
                    }
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 pr-12 text-gray-800 font-mono text-sm tracking-widest focus:outline-none focus:border-[#00a862] transition-colors placeholder-gray-300"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="5" width="20" height="14" rx="2" fill="#e2e8f0" />
                      <rect x="2" y="9" width="20" height="3" fill="#cbd5e1" />
                      <rect x="5" y="14" width="5" height="2" rx="1" fill="#94a3b8" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Security Code */}
              <div className="mb-6 sm:mb-7">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Security Code (PIN)
                </label>
                <div className="relative">
                  <input
                    type="password"
                    inputMode="numeric"
                    placeholder="••••"
                    maxLength={8}
                    value={securityCode}
                    onChange={(e) =>
                      setSecurityCode(e.target.value.replace(/\D/g, ""))
                    }
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 pr-12 text-gray-800 font-mono text-sm tracking-widest focus:outline-none focus:border-[#00a862] transition-colors placeholder-gray-300"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="11" width="18" height="11" rx="2" stroke="#cbd5e1" strokeWidth="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-1.5 ml-1">
                  Found on the back of your card
                </p>
              </div>

              <button
                onClick={handleSubmit}
                disabled={!isValid}
                className="w-full bg-[#00a862] disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-3.5 rounded-full transition-all duration-150 hover:bg-[#008f53] active:scale-95 disabled:cursor-not-allowed shadow-md disabled:shadow-none"
              >
                Check Balance
              </button>

              <p className="text-center text-xs text-gray-400 mt-4 pb-2">
                Need help?{" "}
                <a
                  href="https://www.starbucks.com/customer-service"
                  className="text-[#00a862] underline hover:text-[#1e3932]"
                >
                  Contact support
                </a>
              </p>
            </div>
          ) : (
            <div className="fade-slide text-center py-4">
              <div className="w-16 h-16 bg-[#e6f4ee] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="#00a862"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">Card Found!</h3>
              <p className="text-gray-500 text-sm mb-6">
                Here is the balance for your gift card.
              </p>
              <div className="bg-[#f0faf5] border border-[#b2e0cb] rounded-2xl px-6 py-5 mb-6">
                <p className="text-xs text-[#2d6a4f] uppercase tracking-widest font-bold mb-1">
                  Available Balance
                </p>
                <p className="text-4xl font-bold text-[#1e3932]">$25.00</p>
              </div>
              <button
                onClick={onClose}
                className="w-full border-2 border-[#1e3932] text-[#1e3932] font-bold py-3 rounded-full hover:bg-[#1e3932] hover:text-white transition-all duration-200"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── MAIN COMPONENT ─────────────────────────────
export default function Giftcard() {
  const navigate = useNavigate();

  const [selected, setSelected] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [showBalanceModal, setShowBalanceModal] = useState(false);

  const featuredRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const scroll = (dir) => {
    featuredRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = featuredRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 30);
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 30;
    setShowRight(!atEnd);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* TITLE */}
      <div className="px-4 sm:px-6 md:px-8 pt-6 sm:pt-8 md:pt-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Gift cards</h1>
      </div>

      {/* FEATURED SECTION */}
      <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6">
        <div className="flex justify-between mb-3 sm:mb-4">
          <p className="font-bold uppercase text-xs sm:text-sm tracking-[2px]">Featured</p>
          <button
            onClick={() => setShowAll(true)}
            className="text-green-700 font-semibold hover:underline text-sm"
          >
            See more
          </button>
        </div>

        <div className="relative">
          {showLeft && (
            <button
              onClick={() => scroll(-1)}
              className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg p-2.5 sm:p-3 rounded-full hover:bg-gray-50 transition-all items-center justify-center"
            >
              <img src={icon} alt="prev" className="w-4 h-4 sm:w-5 sm:h-5 rotate-180" />
            </button>
          )}

          <div
            ref={featuredRef}
            onScroll={handleScroll}
            className="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scroll-smooth no-scrollbar px-1 pb-4 sm:pb-6"
          >
            {[image8, image9, image10, image11, image12, image13, image14].map(
              (img, i) => (
                <Card
                  key={i}
                  img={img}
                  onClick={() => setSelected(i + 1)}
                />
              ),
            )}
          </div>

          {showRight && (
            <button
              onClick={() => scroll(1)}
              className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg p-2.5 sm:p-3 rounded-full hover:bg-gray-50 transition-all items-center justify-center"
            >
              <img src={icon} alt="next" className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )}
        </div>
      </div>

      {/* SEE ALL MODAL */}
      {showAll && (
        <div className="fixed inset-0 bg-white z-50 p-4 sm:p-6 md:p-8 overflow-y-auto">
          <div className="flex justify-between mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold">All Gift Cards</h2>
            <button
              onClick={() => setShowAll(false)}
              className="text-xl sm:text-2xl font-bold text-gray-500 hover:text-black transition"
            >
              Close ✕
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {[image8, image9, image10, image11, image12, image13, image14].map(
              (img, i) => (
                <div
                  key={i}
                  onClick={() => setSelected(i + 1)}
                  className="relative w-full aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-out group hover:-translate-y-2 hover:shadow-[0_-5px_15px_rgba(0,0,0,0.25)]"
                >
                  <img
                    src={img}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    alt={`Gift Card ${i + 1}`}
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition duration-500" />
                </div>
              ),
            )}
          </div>
        </div>
      )}

      {/* BANNER */}
      <div className="mx-4 sm:ml-6 md:ml-10 mt-6 sm:mt-8 md:mt-10">
        <div className="w-full md:w-[98%] bg-gray-300 rounded-xl flex flex-col sm:flex-row items-start sm:items-center relative px-4 sm:px-6 py-4 sm:py-0 sm:h-20 gap-3 sm:gap-0">
          <img
            src={logo}
            alt="Logo"
            className="sm:absolute sm:left-6 sm:top-1/2 sm:-translate-y-1/2 w-16 sm:w-20 md:w-24 flex-shrink-0"
          />
          <p className="sm:ml-24 md:ml-28 text-gray-800 font-semibold text-xs sm:text-sm leading-snug">
            Effortlessly send up to 10 eGifts per purchase. Select a design to start!
          </p>
        </div>
      </div>

      {/* RECEIVED A GIFT CARD SECTION */}
      <div className="mt-6 sm:mt-8 md:mt-10 mb-6 sm:mb-8 md:mb-10">
        <div className="bg-[#48deb629] px-4 sm:px-6 md:px-8 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center sm:flex-wrap gap-3 sm:gap-x-6 sm:gap-y-3">
          <p className="text-black font-bold text-lg sm:text-xl md:text-2xl flex-shrink-0">
            Received a gift card?
          </p>
          <div className="flex flex-row items-center gap-3 flex-wrap">
            <a
              href="https://www.starbucks.com/account/cards"
              className="bg-none text-black border border-black text-xs sm:text-sm font-bold px-4 sm:px-6 py-2 sm:py-2.5 rounded-full hover:bg-gray-800 hover:text-white active:scale-95 transition-all duration-150 shadow-md whitespace-nowrap"
            >
              Add or Reload
            </a>
            <button
              onClick={() => setShowBalanceModal(true)}
              className="bg-black text-white text-xs sm:text-sm cursor-pointer font-bold px-4 sm:px-6 py-2 sm:py-2.5 rounded-full hover:bg-gray-800 active:scale-95 transition-all duration-150 shadow-md whitespace-nowrap"
            >
              Check balance
            </button>
          </div>
          <div className="sm:ml-auto">
            <a
              href="https://www.starbucks.com/terms/manage-gift-cards/"
              className="text-green-900 font-bold text-xs sm:text-sm hover:text-green-600 transition-colors"
            >
              Card Terms & Conditions
            </a>
          </div>
        </div>
      </div>

      {/* CHECK BALANCE MODAL */}
      {showBalanceModal && (
        <CheckBalanceModal onClose={() => setShowBalanceModal(false)} />
      )}

      {/* BIRTHDAY CARD */}
      <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6">
        <div className="flex justify-between mb-3 sm:mb-4">
          <p className="font-bold uppercase text-xs sm:text-sm tracking-[2px]">BIRTHDAY</p>
        </div>
        <div className="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scroll-smooth no-scrollbar px-1 pb-4 sm:pb-6">
          {[card0, card1, card2].map((img, i) => (
            <Card key={i} img={img} onClick={() => navigate(`/card/${i + 1}`)} />
          ))}
        </div>
      </div>

      {/* THANK YOU CARD */}
      <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6">
        <div className="flex justify-between mb-3 sm:mb-4">
          <p className="font-bold uppercase text-xs sm:text-sm tracking-[2px]">THANK YOU</p>
        </div>
        <div className="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scroll-smooth no-scrollbar px-1 pb-4 sm:pb-6">
          {[card3, card4, image12].map((img, i) => (
            <Card key={i} img={img} onClick={() => navigate(`/card/${i + 1}`)} />
          ))}
        </div>
      </div>
    </div>
  );
}c