import React from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

/* ─────────────────────────────────────────────
   SIDEBAR MENU
───────────────────────────────────────────── */
const SIDEBAR = [
  { title: "The Latest", id: "latest" },
  { title: "Trending", id: "trending" },
  { title: "Energy Refreshers", id: "energy" },

  { title: "Drinks", isHeader: true },
  { title: "Hot Coffee", id: "hot-coffee" },
  { title: "Cold Coffee", id: "cold-coffee" },
  { title: "Matcha", id: "matcha" },

  { title: "Food", isHeader: true },
  { title: "Breakfast", id: "breakfast" },
  { title: "Bakery", id: "bakery" },

  { title: "At Home Coffee", isHeader: true },
  { title: "Whole Bean", id: "bean" },

  { title: "Shopping Bag", id: "bag" },
];

export default function Menu() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white flex">

      {/* ───────── SIDEBAR ───────── */}
      <div className="w-64 border-r p-6 hidden md:block">
        {SIDEBAR.map((item, i) => (
          <div key={i}>
            {item.isHeader ? (
              <p className="mt-6 mb-2 text-sm font-bold text-gray-900">
                {item.title}
              </p>
            ) : (
              <NavLink
                to={`/menu/${item.id}`}
                className={({ isActive }) =>
                  `block py-1 text-sm ${
                    isActive
                      ? "text-green-800 font-semibold"
                      : "text-gray-600 hover:text-black"
                  }`
                }
              >
                {item.title}
              </NavLink>
            )}
          </div>
        ))}
      </div>

      {/* ───────── CONTENT ───────── */}
      <div className="flex-1">
        <Outlet />
      </div>

    </div>
  );
}