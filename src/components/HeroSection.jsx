import React from 'react';
import { Search, MapPin, Briefcase, Building2, Users, FileText } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="bg-gradient from-blue-50 to-white py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Content */}
          <div className="flex-1 w-full">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Find a job that suits<br />your interest & skills.
            </h1>
            <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">
              Aliquam vitae turpis in diam convallis finibus in at risus. Nullam
              in scelerisque leo, eget sollicitudin velit bestibulum.
            </p>
            
            {/* Search Box */}
            <div className="bg-white p-3 md:p-4 rounded-lg shadow-md flex flex-col md:flex-row items-center gap-3 md:gap-4 w-full">
              <div className="flex-1 flex items-center space-x-2 w-full">
                <Search className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Job title, Keyword..."
                  className="flex-1 outline-none text-sm md:text-base"
                />
              </div>
              <div className="flex-1 flex items-center space-x-2 w-full">
                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Your Location"
                  className="flex-1 outline-none text-sm md:text-base"
                />
              </div>
              <button className="bg-blue-600 text-white px-6 md:px-8 py-2 md:py-3 rounded hover:bg-blue-700 w-full md:w-auto text-sm md:text-base">
                Find Job
              </button>
            </div>
            
            <p className="text-xs md:text-sm text-gray-500 mt-4">
              Suggestion: <span className="text-gray-700">Designer, Programing, <span className="text-blue-600">Digital Marketing</span>, Video, Animation</span>
            </p>
          </div>
          
          {/* Right Image */}
          <div className="flex-1 flex justify-center w-full">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=400&fit=crop" 
              alt="Job Search" 
              className="w-full max-w-md lg:max-w-lg h-64 md:h-80 lg:h-96 object-contain" 
            />
          </div>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 mt-10 md:mt-12 lg:mt-16">
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="bg-blue-100 p-2 md:p-3 rounded">
                <Briefcase className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">1,75,324</h3>
                <p className="text-sm md:text-base text-gray-600">Live Job</p>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-600 p-4 md:p-6 rounded-lg shadow-sm">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="bg-white p-2 md:p-3 rounded">
                <Building2 className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white">97,354</h3>
                <p className="text-sm md:text-base text-blue-100">Companies</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="bg-blue-100 p-2 md:p-3 rounded">
                <Users className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">38,47,154</h3>
                <p className="text-sm md:text-base text-gray-600">Candidates</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="bg-blue-100 p-2 md:p-3 rounded">
                <FileText className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">7,532</h3>
                <p className="text-sm md:text-base text-gray-600">New Jobs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}