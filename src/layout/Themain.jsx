import React, { useState } from "react";
import { Outlet, useNavigate, NavLink } from "react-router-dom";
import { MapPin, Menu, X } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaSpotify,
  FaPinterest,
  FaXTwitter,
} from "react-icons/fa6";
import image from "../assets/images/image.png";

export default function Themain() {
  const navigate = useNavigate();
  const [loadingType, setLoadingType] = useState(null);
  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const startLoading = (path, type) => {
    if (loadingType) return;
    setMobileMenuOpen(false);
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

  const navLinkClass = ({ isActive }) =>
    `pb-1 border-b-2 transition ${
      isActive
        ? "border-green-700 text-green-700"
        : "border-transparent hover:border-green-700"
    }`;

  return (
    <div>
      {/* Progress Bar */}
      {loadingType && (
        <div
          className="fixed top-0 left-0 h-1 bg-green-600 z-50 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      )}

      <header className="w-full bg-white shadow-sm sticky top-0 z-40">
        <nav className="flex items-center justify-between w-full px-4 sm:px-6 md:px-8 h-16 md:h-24">
          {/* LEFT */}
          <div className="flex items-center gap-6 md:gap-10">
            <img
              src={image}
              alt="logo"
              className="h-9 md:h-12 cursor-pointer"
              onClick={() => startLoading("/", "logo")}
            />

            {/* Desktop Nav Links */}
            <ul className="hidden md:flex gap-6 font-bold text-[16px] tracking-widest">
              <li><NavLink to="/menu" className={navLinkClass}>MENU</NavLink></li>
              <li><NavLink to="/reward" className={navLinkClass}>REWARDS</NavLink></li>
              <li><NavLink to="/gift" className={navLinkClass}>GIFT CARDS</NavLink></li>
            </ul>
          </div>

          {/* RIGHT - Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer hover:text-green-700 transition">
              <MapPin size={18} />
              <span className="text-sm font-medium">Find a store</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => startLoading("/login", "login")}
                disabled={loadingType !== null}
                className="flex items-center justify-center h-9 px-5 rounded-full border border-black text-sm font-semibold tracking-wide hover:bg-gray-100 transition-all duration-200"
              >
                {loadingType === "login" ? "Loading..." : "Sign in"}
              </button>
              <button
                onClick={() => startLoading("/join", "join")}
                disabled={loadingType !== null}
                className="flex items-center justify-center h-9 px-5 rounded-full bg-black text-white text-sm font-semibold tracking-wide hover:bg-gray-800 transition-all duration-200"
              >
                {loadingType === "join" ? "Loading..." : "Join now"}
              </button>
            </div>
          </div>

          {/* RIGHT - Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md hover:bg-gray-100 transition"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-6 flex flex-col gap-5 shadow-md">
            <NavLink
              to="/menu"
              className={navLinkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              MENU
            </NavLink>
            <NavLink
              to="/reward"
              className={navLinkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              REWARDS
            </NavLink>
            <NavLink
              to="/gift"
              className={navLinkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              GIFT CARDS
            </NavLink>

            <div className="flex items-center gap-2 cursor-pointer hover:text-green-700 transition text-sm font-medium">
              <MapPin size={16} />
              <span>Find a store</span>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => startLoading("/login", "login")}
                disabled={loadingType !== null}
                className="flex-1 flex items-center justify-center h-9 px-4 rounded-full border border-black text-sm font-semibold tracking-wide hover:bg-gray-100 transition-all duration-200"
              >
                {loadingType === "login" ? "Loading..." : "Sign in"}
              </button>
              <button
                onClick={() => startLoading("/join", "join")}
                disabled={loadingType !== null}
                className="flex-1 flex items-center justify-center h-9 px-4 rounded-full bg-black text-white text-sm font-semibold tracking-wide hover:bg-gray-800 transition-all duration-200"
              >
                {loadingType === "join" ? "Loading..." : "Join now"}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Page content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="w-full bg-white mt-10 shadow-gray-300 shadow-[0_0_10px]">
        <div className="w-full px-4 sm:px-6 md:px-8 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-8 text-sm text-gray-700">
            <div>
              <h3 className="font-bold mb-4 text-base md:text-xl">About Us</h3>
              <ul className="space-y-3 font-medium text-sm md:text-[16px] tracking-wide text-gray-500">
                <li className="hover:text-black cursor-pointer">Our Company</li>
                <li className="hover:text-black cursor-pointer">Our Coffee</li>
                <li className="hover:text-black cursor-pointer">About Starbucks</li>
                <li className="hover:text-black cursor-pointer">Starbucks Archive</li>
                <li className="hover:text-black cursor-pointer">Investor Relations</li>
                <li className="hover:text-black cursor-pointer">Customer Service</li>
                <li className="hover:text-black cursor-pointer">Contact Us</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4 text-base md:text-xl">Careers</h3>
              <ul className="space-y-3 font-medium text-sm md:text-[16px] tracking-wide text-gray-500">
                <li className="hover:text-black cursor-pointer">Culture and Values</li>
                <li className="hover:text-black cursor-pointer">Belonging at Starbucks</li>
                <li className="hover:text-black cursor-pointer">College Achievement Plan</li>
                <li className="hover:text-black cursor-pointer">Alumni Community</li>
                <li className="hover:text-black cursor-pointer">U.S. Careers</li>
                <li className="hover:text-black cursor-pointer">International Careers</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4 text-base md:text-xl">Social Impact</h3>
              <ul className="space-y-3 font-medium text-sm md:text-[16px] tracking-wide text-gray-500">
                <li className="hover:text-black cursor-pointer">Communities</li>
                <li className="hover:text-black cursor-pointer">Starbucks Foundation</li>
                <li className="hover:text-black cursor-pointer">Sustainability</li>
                <li className="hover:text-black cursor-pointer">Environmental and Social Impact Reporting</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4 text-base md:text-xl">For Business Partners</h3>
              <ul className="space-y-3 font-medium text-sm md:text-[16px] tracking-wide text-gray-500">
                <li className="hover:text-black cursor-pointer">Landlord Support Center</li>
                <li className="hover:text-black cursor-pointer">Suppliers</li>
                <li className="hover:text-black cursor-pointer">Corporate Gift Card Sales</li>
                <li className="hover:text-black cursor-pointer">Office and Foodservice Coffee</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-bold mb-4 text-base md:text-xl">Order and Pickup</h3>
              <ul className="space-y-3 font-medium text-sm md:text-[16px] tracking-wide text-gray-500">
                <li className="hover:text-black cursor-pointer">Order on the App</li>
                <li className="hover:text-black cursor-pointer">Order on the Web</li>
                <li className="hover:text-black cursor-pointer">Delivery</li>
                <li className="hover:text-black cursor-pointer">Order and Pickup Options</li>
                <li className="hover:text-black cursor-pointer">Explore Coffee for Home</li>
              </ul>
            </div>
          </div>

          <div className="my-6 h-0.5 bg-gray-300" />

          <div className="flex flex-wrap gap-4 text-gray-500">
            <FaSpotify className="w-6 h-6 md:w-8 md:h-8 hover:text-black cursor-pointer" />
            <FaFacebook className="w-6 h-6 md:w-8 md:h-8 hover:text-black cursor-pointer" />
            <FaPinterest className="w-6 h-6 md:w-8 md:h-8 hover:text-black cursor-pointer" />
            <FaInstagram className="w-6 h-6 md:w-8 md:h-8 hover:text-black cursor-pointer" />
            <FaYoutube className="w-6 h-6 md:w-8 md:h-8 hover:text-black cursor-pointer" />
            <FaXTwitter className="w-6 h-6 md:w-8 md:h-8 hover:text-black cursor-pointer" />
          </div>
        </div>
      </footer>
    </div>
  );
}