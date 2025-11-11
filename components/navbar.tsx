"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-xl font-semibold text-[#1F2937]">
              🧑‍💼 RecruitFlow
            </h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-[#1F2937] hover:text-blue-600 text-sm">
              Home
            </Link>
            <Link href="/companies" className="text-[#1F2937] hover:text-blue-600 text-sm">
              Companies
            </Link>
            {isLoggedIn && (
              <Link href="/profile" className="text-[#1F2937] hover:text-blue-600 text-sm">
                Profile
              </Link>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="space-x-4 flex items-center">
            {!isLoggedIn ? (
              <>
                <Link
                  href="/login"
                  className="text-[#1F2937] px-4 py-2 text-sm hover:text-blue-600"
                >
                  Login
                </Link>
              </>
            ) : (
              <button
                onClick={() => setIsLoggedIn(false)}
                className="bg-[#1F2937] hover:bg-gray-800 text-white px-4 py-2 rounded-md text-sm"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
