"use client";

import Image from "next/image";
import { FaClock, FaMapMarkerAlt, FaPlay } from "react-icons/fa";
import { BsPersonWorkspace } from "react-icons/bs";

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4 bg-white shadow-md">
        <div className="text-green-700 font-bold text-xl">
          mindrisers <span className="text-xs text-gray-600 ml-2">INSTITUTE OF TECHNOLOGY</span>
        </div>
        <div className="text-sm text-gray-700">मेरो सुनिश्चित भविष्यको लागि</div>
        <div className="text-right text-gray-800 font-bold">
          <span className="text-3xl text-black">#1</span> <br /> IT TRAINING <br /> IN NEPAL
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-10 relative bg-gradient-to-r from-purple-100 to-blue-100">
        {/* Left Content */}
        <div className="bg-white shadow-xl rounded-2xl p-6 w-full md:w-[350px] z-10">
          <h2 className="text-lg font-semibold text-gray-500 mb-1">NOW LEARN</h2>
          <h1 className="text-4xl font-bold text-blue-600 mb-4">MERN Stack</h1>

          <div className="flex items-center gap-3 mb-4">
            <FaClock className="text-blue-500" />
            <p>Duration <span className="font-semibold">3 Months</span></p>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <BsPersonWorkspace className="text-blue-500" />
            <p>Internship and Placement Guaranteed</p>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <FaPlay className="text-blue-500" />
            <p>Career <span className="font-semibold">Full Stack Developer</span></p>
          </div>
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-blue-500" />
            <p>पुतलीसडक, काठमाडौं</p>
          </div>
        </div>

        {/* Right Content */}
        <div className="relative mt-10 md:mt-0 w-full md:w-[500px] flex justify-center items-center">
          <img
            src="https://thumbs.dreamstime.com/b/cute-young-girl-sitting-cross-legged-casual-outfit-making-heart-gesture-her-hands-expressing-happiness-warmth-359797965.jpg"
            alt="Person with laptop"
            className="rounded-lg shadow-md"
          />

          {/* CTA Card */}
          <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 bg-gradient-to-b from-purple-200 to-blue-200 p-4 rounded-2xl shadow-md w-[180px]">
            <p className="text-xs mb-1">Module 2025–2026 Updated</p>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2">
              Join Class <FaPlay className="text-sm" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}