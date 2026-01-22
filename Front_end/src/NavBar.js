import React, { useState } from "react";
import icon from "./assets/img/crop.png";

const NavBar = ({ scrolling = false }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  // Dynamic styles based on scroll state
  const textColor = scrolling ? "text-emerald-600" : "text-white";
  const hoverBg = scrolling ? "hover:bg-emerald-100" : "hover:bg-white/20";
  const logoColor = scrolling ? "text-emerald-600" : "text-white";
  const logoAccent = scrolling ? "text-emerald-500" : "text-emerald-300";

  return (
    <>
      <div className="flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center">
          <img src={icon} className="object-contain w-10 mr-3" alt="Krishi AI Logo" />
          <div className={`text-2xl md:text-3xl ${logoColor} font-extrabold font-poppins tracking-tight`}>
            Krishi<span className={logoAccent}>AI</span>
          </div>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className={`md:hidden p-2 rounded-lg ${hoverBg} transition-colors`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className={`w-6 h-6 ${textColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          <button 
            onClick={() => scrollToSection('home')}
            className={`btn btn-ghost font-semibold ${textColor} ${hoverBg} rounded-full px-6 transition-all duration-300 flex items-center gap-2`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Home
          </button>
          <button 
            onClick={() => scrollToSection('features')}
            className={`btn btn-ghost font-semibold ${textColor} ${hoverBg} rounded-full px-6 transition-all duration-300 flex items-center gap-2`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            Features
          </button>
          <button 
            onClick={() => scrollToSection('predictions')}
            className={`btn btn-ghost font-semibold ${textColor} ${hoverBg} rounded-full px-6 transition-all duration-300 flex items-center gap-2`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Predictions
          </button>
          <button 
            onClick={() => scrollToSection('weather')}
            className={`btn btn-ghost font-semibold ${textColor} ${hoverBg} rounded-full px-6 transition-all duration-300 flex items-center gap-2`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
            Weather
          </button>
          <button className="btn bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full px-6 border-none transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Get Started
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg rounded-b-xl p-4 flex flex-col gap-2 z-50">
          <button 
            onClick={() => scrollToSection('home')}
            className="btn btn-ghost font-semibold text-emerald-600 hover:bg-emerald-100 rounded-lg w-full justify-start flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Home
          </button>
          <button 
            onClick={() => scrollToSection('features')}
            className="btn btn-ghost font-semibold text-emerald-600 hover:bg-emerald-100 rounded-lg w-full justify-start flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            Features
          </button>
          <button 
            onClick={() => scrollToSection('predictions')}
            className="btn btn-ghost font-semibold text-emerald-600 hover:bg-emerald-100 rounded-lg w-full justify-start flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Predictions
          </button>
          <button 
            onClick={() => scrollToSection('weather')}
            className="btn btn-ghost font-semibold text-emerald-600 hover:bg-emerald-100 rounded-lg w-full justify-start flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
            Weather
          </button>
          <button className="btn bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg w-full border-none flex items-center gap-2 justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Get Started
          </button>
        </div>
      )}
    </>
  );
};

export default NavBar;
