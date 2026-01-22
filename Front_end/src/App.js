import "./App.css";
import NavBar from "./NavBar";
import bgheader from "./assets/img/bgheader.jpg";
import First from "./sections/first";
import Model1 from "./sections/Model1";
import Model2 from "./sections/Model2";
import Model3 from "./sections/Model3";
import WeatherWidget from "./sections/WeatherWidget";
import CropCalendar from "./sections/CropCalendar";
import Footer from "./sections/Footer";
import { useEffect, useState } from "react";

function App() {
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const shouldScrolling = scrollTop > 100;

      if (shouldScrolling !== scrolling) {
        setScrolling(shouldScrolling);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolling]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-gradient-to-b from-emerald-50 to-white min-h-screen font-poppins">
      {/* Hero Section */}
      <div id="home" className="relative">
        <div className="relative min-h-screen">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img
              src={bgheader}
              className="w-full h-full object-cover"
              alt="Agricultural Background"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 via-emerald-800/60 to-transparent"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col min-h-screen">
            {/* Fixed Navigation */}
            <div
              className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                scrolling
                  ? "bg-white/95 backdrop-blur-md shadow-lg py-2"
                  : "bg-transparent py-4"
              }`}
            >
              <div className="max-w-7xl mx-auto">
                <NavBar scrolling={scrolling} />
              </div>
            </div>

            {/* Hero Text */}
            <div className="flex-1 flex items-center">
              <div className="max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16">
                <div className="max-w-3xl">
                  <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                    Krishi<span className="text-emerald-400">AI</span>
                  </h1>
                  
                  {/* Clear App Description */}
                  <div className="text-lg text-emerald-100 mb-6 leading-relaxed space-y-3">
                    <p className="font-medium text-white text-xl md:text-2xl">
                      Your Smart Farming Assistant
                    </p>
                    <p className="text-base md:text-lg">
                      Upload a photo of your crop or enter soil details, and our AI will tell you 
                      which crops to grow, what fertilizers to use, and if your plant is sick.
                    </p>
                    <p className="text-emerald-200 italic text-base">
                      No complex technology knowledge needed — just simple answers for better farming.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
              <button 
                onClick={() => scrollToSection('features')}
                className="text-white/70 hover:text-white transition-colors"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gradient-to-b from-white to-emerald-50">
        <First />
      </div>

      {/* Weather Widget Section */}
      <div className="bg-emerald-50">
        <WeatherWidget />
      </div>

      {/* Prediction Models Section */}
      <div id="predictions" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
          <div className="text-center">
            <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold">
              AI Predictions
            </span>
            <h2 className="text-4xl font-bold text-emerald-700 mt-6 mb-4">
              Try Our Smart Prediction Tools
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Enter your farm data and get instant AI-powered recommendations
            </p>
          </div>
        </div>
        
        <div className="space-y-8">
          <Model1 />
          <Model2 />
          <Model3 />
        </div>
      </div>

      {/* Crop Calendar Section */}
      <CropCalendar />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
