import React from "react";
import { Link } from "react-router-dom";

import image1 from "../assets/images/image copy.png";
import image2 from "../assets/images/image copy 2.png";
import image3 from "../assets/images/image copy 3.png";
import image4 from "../assets/images/image copy 4.png";

export default function Home() {
  return (
    <>
      {/* TOP BAR */}
      <div className="w-full flex justify-center items-center ">
        <div className="w-[95%] h-30 bg-green-950 flex justify-center items-center text-white gap-3 py-3">
          <h1 className="text-xl font-semibold">It's a great day for coffee</h1>

          <Link
            to="/menu"
            className="border-2 border-white px-6 py-2 rounded-full hover:bg-green-700 transition"
          >
            Start an order
          </Link>
        </div>
      </div>

      {/* SECTION 1 */}
      <section className="w-full h-96 mt-7 flex justify-center">
        <div className="w-[47.5%]">
          <img src={image1} className="w-full h-full object-cover" />
        </div>

        <div className="w-[47.5%] bg-green-900 flex flex-col justify-center items-center text-white text-center px-10">
          <h1 className="text-2xl font-bold mb-4">Spring break travel hack</h1>

          <p className="mb-6 max-w-md font-medium text-[18px]">
            Save time at the airport by ordering ahead in the Starbucks® app.
            Then skip the line to pick up your faves on your way to the gate.
          </p>

          <Link
            to="/menu"
            className="border-2 font-bold border-white px-6 py-2 rounded-full hover:bg-white hover:text-green-800 transition"
          >
            Order, pick up & fly
          </Link>
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="w-full h-96 mt-7 flex justify-center">
        <div className="w-[47.5%] bg-green-900 flex flex-col justify-center items-center text-white text-center px-10">
          <h1 className="text-2xl font-bold mb-4">The new Starbucks® Rewards is here</h1>
          <p className="mb-6 max-w-md font-medium text-[18px]">
            Introducing three new status levels, new perks and more ways to earn Stars than ever.*
          </p>

          <Link
            to="/terms"
            className="bg-white font-bold text-green-800 px-6 py-2 rounded-full hover:bg-transparent border-2 border-white hover:text-white transition"
          >
            See what it means for you
          </Link>
        </div>

        <div className="w-[47.5%]">
          <img src={image2} className="w-full h-full object-cover" />
        </div>
      </section>

      {/* SECTION 3 */}
      <section className="w-full h-96 mt-7 flex justify-center">
        <div className="w-[47.5%]">
          <img src={image3} className="w-full h-full object-cover" />
        </div>

        <div className="w-[47.5%] bg-green-900 flex flex-col justify-center items-center text-white text-center px-10">
          <h1 className="text-2xl font-bold mb-4">Spring starts now</h1>
          <p className="mb-6 max-w-md font-medium text-[18px]">
           Iced Lavender Cream Matcha and Iced Lavender Cream Chai are back in bloom, joined by the new Iced Ube Coconut Macchiato, Toasted Coconut Cream Cold Brew and so much more.
          </p>

          <Link
            to="/menu"
            className="bg-white font-bold text-green-800 px-6 py-2 rounded-full hover:bg-transparent border-2 border-white hover:text-white transition"
          >
            See the spring menu
          </Link>
        </div>
      </section>

      {/* SECTION 4 */}
      <section className="w-full h-72 mt-7 flex justify-center">
        <div className="w-[47.5%] bg-green-900 flex flex-col justify-center items-center text-white text-center px-10">
          <h1 className="text-2xl font-bold mb-4">Made especially for matcha fans</h1>
          <p className="mb-6 max-w-md font-medium text-[18px]">
            Show off your love of matcha with new drinkware in every shade of fresh-whisked green.
          </p>

          <Link
            to="/terms"
            className="border-2 font-bold border-white px-6 py-2 rounded-full hover:bg-white hover:text-green-800 transition"
          >
            Find a store
          </Link>
        </div>

        <div className="w-[47.5%]">
          <img src={image4} className="w-full h-full object-cover" />
        </div>
      </section>
    </>
  );
}
