import React, { useState, useRef, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";

const MENU_TABS = [
  { id: "menu", label: "Menu" },
  { id: "featured", label: "Featured" },
  { id: "previous", label: "Previous" },
  { id: "favorite", label: "Favorite" },
];

export default function MenuLayout() {
  return (
    <div className="min-h-screen bg-white">
      {/* TOP TABS */}
      <div className="sticky top-0 z-20 bg-gray-200">
        <div className="flex gap-6 sm:gap-8 md:gap-10 px-4 sm:px-6 md:px-6 md:ml-24 h-12 sm:h-14 overflow-x-auto scrollbar-hide">
          {MENU_TABS.map((tab) => (
            <NavLink
              key={tab.id}
              to={`/menu/${tab.id === "menu" ? "" : tab.id}`}
              end={tab.id === "menu"}
              className={({ isActive }) =>
                `relative flex-shrink-0 flex items-center h-full text-xs sm:text-sm font-semibold transition ${
                  isActive ? "text-black" : "text-gray-500 hover:text-black"
                }
                after:content-['']
                after:absolute
                after:left-0
                after:bottom-[8px]
                sm:after:bottom-[10px]
                after:w-full
                after:h-[0.5px]
                after:bg-black
                after:origin-center
                after:transition-transform
                ${isActive ? "after:scale-x-100" : "after:scale-x-0"}`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </div>
      </div>

      <Outlet />
    </div>
  );
}