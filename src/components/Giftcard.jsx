import React, { useState, useRef } from "react";

import image8 from "../assets/cardimages/image copy 8.png";
import image9 from "../assets/cardimages/image copy 9.png";
import image10 from "../assets/cardimages/image copy 10.png";
import image11 from "../assets/cardimages/image copy 11.png";
import image12 from "../assets/cardimages/image copy 12.png";
import image13 from "../assets/cardimages/image copy 13.png";
import image14 from "../assets/cardimages/image copy 14.png";
import icon from "../assets/images/leftandright.png";

// ── CARD COMPONENT ─────────────────────────────
function Card({
  img,
  label,
  onClick,
  selected,
  width = "w-[300px]",
  height = "h-[190px]",
}) {
  return (
    <div
      onClick={onClick}
      className={`
        relative ${width} ${height} flex-shrink-0 rounded-3xl overflow-hidden cursor-pointer
        transition-all duration-500 ease-out group
        ${selected 
          ? "scale-105 ring-4 ring-green-700 shadow-2xl -translate-y-2" 
          : "hover:-translate-y-3 hover:shadow-xl"
        }
      `}
    >
      {/* Card Image */}
      <img 
        src={img} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        alt="gift card"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-opacity duration-500" />

      {/* Glossy Shine Effect */}
      <div className="absolute inset-0 
                      bg-gradient-to-r from-transparent via-white/35 to-transparent 
                      -skew-x-12 translate-x-[-150%] group-hover:translate-x-[200%] 
                      transition-transform duration-700 ease-out pointer-events-none" />

      {/* Subtle Border */}
      <div className="absolute inset-0 border border-white/40 rounded-3xl pointer-events-none" />

      {/* Label */}
      {label && (
        <div className="absolute bottom-4 left-4 text-white font-bold text-base drop-shadow-md z-10">
          {label}
        </div>
      )}

      {/* Selected Indicator */}
      {selected && (
        <div className="absolute -top-3 -right-3 bg-green-700 text-white text-xs font-bold 
                        px-4 py-1.5 rounded-full shadow-lg ring-2 ring-white z-20">
          SELECTED
        </div>
      )}
    </div>
  );
}

// ── MAIN COMPONENT ─────────────────────────────
export default function Giftcard() {
  const [selected, setSelected] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const featuredRef = useRef(null);

  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const scroll = (dir) => {
    featuredRef.current?.scrollBy({
      left: dir * 1000,
      behavior: "smooth",
    });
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
      <div className="px-8 pt-10">
        <h1 className="text-4xl font-bold">Gift cards</h1>
      </div>

      {/* FEATURED SECTION */}
      <div className="px-8 py-6">
        <div className="flex justify-between mb-4">
          <p className="font-bold uppercase text-sm tracking-[2px]">Featured</p>
          <button
            onClick={() => setShowAll(true)}
            className="text-green-700 font-semibold hover:underline"
          >
            See more
          </button>
        </div>

        {/* Scrollable Row */}
        <div className="relative">
          {/* LEFT BUTTON */}
          {showLeft && (
            <button
              onClick={() => scroll(-1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg p-3 rounded-full hover:bg-gray-50 transition-all"
            >
              <img src={icon} alt="prev" className="w-5 h-5 rotate-180" />
            </button>
          )}

          {/* CARDS CONTAINER */}
          <div
            ref={featuredRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar px-2 pb-6"
          >
            <Card img={image8}  onClick={() => setSelected(1)} selected={selected === 1} />
            <Card img={image9}  onClick={() => setSelected(2)} selected={selected === 2} />
            <Card img={image10} onClick={() => setSelected(3)} selected={selected === 3} />
            <Card img={image11} onClick={() => setSelected(4)} selected={selected === 4} />
            <Card img={image12} onClick={() => setSelected(5)} selected={selected === 5} />
            <Card img={image13} onClick={() => setSelected(6)} selected={selected === 6} />
            <Card img={image14} onClick={() => setSelected(7)} selected={selected === 7} />
          </div>

          {/* RIGHT BUTTON */}
          {showRight && (
            <button
              onClick={() => scroll(1)}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg p-3 rounded-full hover:bg-gray-50 transition-all"
            >
              <img src={icon} alt="next" className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* SEE ALL MODAL */}
      {showAll && (
        <div className="fixed inset-0 bg-white z-50 p-8 overflow-y-auto">
          <div className="flex justify-between mb-8">
            <h2 className="text-3xl font-bold">All Gift Cards</h2>
            <button
              onClick={() => setShowAll(false)}
              className="text-2xl font-bold text-gray-500 hover:text-black transition"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[image8, image9, image10, image11, image12, image13, image14].map(
              (img, i) => (
                <Card
                  key={i}
                  img={img}
                  label={`Gift Card ${i + 1}`}
                  width="w-full"
                  height="h-[220px]"
                  onClick={() => setSelected(i + 1)}
                  selected={selected === i + 1}
                />
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}