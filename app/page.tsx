"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState } from "react";

export default function HomePage() {

  // TEMP — Later we replace with actual database check
  const [profileCompleted] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">

      {/* Profile Completion Alert */}
      {!profileCompleted && (
        <div className="bg-yellow-50 border-b border-yellow-200 text-yellow-800 text-sm py-3 px-4 text-center">
          <span className="font-semibold">Complete your profile</span> to get discovered by recruiters faster. 
          <Link href="/profile" className="ml-1 underline hover:text-yellow-900">
            Complete Now →
          </Link>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">

              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Launch Your 
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Career</span>
                <br />
                With Confidence
              </h1>

              <p className="mt-6 text-xl text-gray-600 max-w-2xl">
                Create your developer profile, showcase your projects, and get noticed by companies actively hiring fresh talent.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

                {/* Main CTA */}
                {!profileCompleted ? (
                  <Link 
                    href="/profile"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Complete Your Profile
                  </Link>
                ) : (
                  <Link 
                    href="/jobs" 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Explore Jobs
                  </Link>
                )}

                <Link 
                  href="/companies" 
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300"
                >
                  Browse Companies
                </Link>
              </div>

              <div className="mt-8 flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-500">
                <div className="flex items-center"><div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>500+ Companies</div>
                <div className="flex items-center"><div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>10,000+ Jobs</div>
                <div className="flex items-center"><div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>50,000+ Hired</div>
              </div>
            </div>

            {/* Right Visual Stays Same */}
            <div className="relative">
              <div className="relative h-80 lg:h-96 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl shadow-2xl transform rotate-3">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-2xl"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-center p-8">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Your Dream Job Awaits</h3>
                    <p className="text-blue-100">Start your journey today</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* The rest of your Features, CTA, Footer remain exactly the same */}
      
      {/* ... KEEP YOUR EXISTING CODE BELOW ... */}

    </div>
  );
}
