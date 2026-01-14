'use client';

import { FileCheck, Users, Calendar, TrendingUp } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Column - Text Content */}
        <div>
          <h1 className="text-4xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide leading-tight">
            Executive Management Approval
          </h1>
          <p className="text-gray-700 mb-8 text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Amet consectetur adipiscing elit quisque faucibus ex sapien. Quisque faucibus ex sapien vitae pellentesque sem placerat. Vitae pellentesque sem placerat in id cursus mi.
          </p>
          <button className="px-6 py-3 border-2 border-[#10b981] text-[#2c3e50] rounded-lg font-semibold hover:bg-[#10b981] hover:text-white transition-colors">
            Get Started
          </button>
        </div>

        {/* Right Column - Illustration */}
        <div className="flex justify-center items-center">
          <div className="relative w-full max-w-md">
            {/* Illustration using SVG and icons */}
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8 relative overflow-hidden">
              {/* Decorative background elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#10b981] opacity-10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-400 opacity-10 rounded-full -ml-12 -mb-12"></div>
              
              {/* Main illustration content */}
              <div className="relative z-10">
                {/* Central form/screen */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6 border-2 border-orange-200">
                  <div className="bg-orange-400 h-8 rounded-t-lg mb-4 -mx-6 -mt-6"></div>
                  <div className="space-y-3">
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-full"></div>
                    <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                    <div className="flex items-center gap-4 mt-4">
                      <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                        <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                    <div className="space-y-2 mt-4">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-[#10b981] rounded flex items-center justify-center">
                          <div className="w-2 h-2 bg-[#10b981] rounded"></div>
                        </div>
                        <div className="h-2 bg-gray-200 rounded w-1/3"></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-[#10b981] rounded flex items-center justify-center">
                          <div className="w-2 h-2 bg-[#10b981] rounded"></div>
                        </div>
                        <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-gray-300 rounded"></div>
                        <div className="h-2 bg-gray-200 rounded w-2/5"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* People around the form */}
                <div className="flex items-end justify-around relative">
                  {/* Left person with pencil */}
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-2 shadow-lg">
                      <FileCheck className="w-8 h-8 text-white" />
                    </div>
                    <div className="w-20 h-1 bg-blue-400 rounded"></div>
                  </div>

                  {/* Middle person on ladder */}
                  <div className="flex flex-col items-center -mb-4">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mb-1 shadow-lg">
                      <Calendar className="w-6 h-6 text-yellow-900" />
                    </div>
                    <div className="w-16 h-16 bg-yellow-300 rounded-lg flex items-center justify-center shadow-lg">
                      <TrendingUp className="w-8 h-8 text-yellow-900" />
                    </div>
                  </div>

                  {/* Right person with folder */}
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <div className="w-12 h-2 bg-red-400 rounded"></div>
                  </div>
                </div>

                {/* Floating checkmarks */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <div className="w-8 h-8 bg-[#10b981] rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="w-6 h-6 bg-[#10b981] rounded-full flex items-center justify-center shadow-lg opacity-75">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
