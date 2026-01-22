import React, { useState } from "react";

// SVG Icons for crops and seasons
const SeasonIcons = {
  Kharif: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 19v2M12 19v2M16 19v2" />
    </svg>
  ),
  Rabi: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
    </svg>
  ),
  Zaid: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
    </svg>
  ),
};

const CropIcon = () => (
  <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const SowingIcon = () => (
  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const HarvestIcon = () => (
  <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const CropCalendar = () => {
  const [selectedSeason, setSelectedSeason] = useState("Kharif");

  const seasons = {
    Kharif: {
      period: "June - October",
      description: "Monsoon crops sown at the beginning of the rainy season",
      crops: [
        { name: "Rice", sowingTime: "June-July", harvestTime: "October-November" },
        { name: "Cotton", sowingTime: "April-May", harvestTime: "October-December" },
        { name: "Maize", sowingTime: "June-July", harvestTime: "September-October" },
        { name: "Soybean", sowingTime: "June-July", harvestTime: "September-October" },
        { name: "Groundnut", sowingTime: "June-July", harvestTime: "October-November" },
        { name: "Sugarcane", sowingTime: "February-March", harvestTime: "January-March" },
      ],
    },
    Rabi: {
      period: "November - April",
      description: "Winter crops sown after the monsoon season",
      crops: [
        { name: "Wheat", sowingTime: "October-November", harvestTime: "March-April" },
        { name: "Mustard", sowingTime: "October-November", harvestTime: "February-March" },
        { name: "Chickpea", sowingTime: "October-November", harvestTime: "February-March" },
        { name: "Barley", sowingTime: "October-November", harvestTime: "March-April" },
        { name: "Potato", sowingTime: "October-November", harvestTime: "January-March" },
        { name: "Peas", sowingTime: "October-November", harvestTime: "February-March" },
      ],
    },
    Zaid: {
      period: "March - June",
      description: "Summer crops grown between Rabi and Kharif seasons",
      crops: [
        { name: "Watermelon", sowingTime: "February-March", harvestTime: "May-June" },
        { name: "Muskmelon", sowingTime: "February-March", harvestTime: "May-June" },
        { name: "Cucumber", sowingTime: "February-March", harvestTime: "May-June" },
        { name: "Bitter Gourd", sowingTime: "February-March", harvestTime: "May-June" },
        { name: "Pumpkin", sowingTime: "February-March", harvestTime: "May-June" },
        { name: "Sunflower", sowingTime: "January-February", harvestTime: "April-May" },
      ],
    },
  };

  const currentSeason = seasons[selectedSeason];

  return (
    <div className="py-16 px-4 md:px-8 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-emerald-700 mb-4 flex items-center justify-center gap-3">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Seasonal Crop Calendar
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Plan your farming activities with our comprehensive seasonal guide
          </p>
        </div>

        {/* Season Selector */}
        <div className="flex justify-center gap-4 mb-12">
          {Object.keys(seasons).map((season) => (
            <button
              key={season}
              onClick={() => setSelectedSeason(season)}
              className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 ${
                selectedSeason === season
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200"
                  : "bg-white text-emerald-600 border-2 border-emerald-200 hover:border-emerald-400"
              }`}
            >
              {SeasonIcons[season]}
              {season}
            </button>
          ))}
        </div>

        {/* Season Info Card */}
        <div className="bg-white rounded-3xl p-8 shadow-xl mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8">
            <div>
              <h3 className="text-3xl font-bold text-emerald-700 flex items-center gap-3">
                <span className="text-emerald-500">{SeasonIcons[selectedSeason]}</span>
                {selectedSeason} Season
              </h3>
              <p className="text-gray-600 mt-2">{currentSeason.description}</p>
            </div>
            <div className="mt-4 md:mt-0 bg-emerald-100 px-6 py-3 rounded-full flex items-center gap-2">
              <CalendarIcon />
              <span className="text-emerald-700 font-semibold">{currentSeason.period}</span>
            </div>
          </div>

          {/* Crops Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentSeason.crops.map((crop, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-4">
                  <CropIcon />
                  <h4 className="text-xl font-bold text-emerald-700">{crop.name}</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <SowingIcon />
                    <span className="font-medium">Sowing:</span>
                    <span>{crop.sowingTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <HarvestIcon />
                    <span className="font-medium">Harvest:</span>
                    <span>{crop.harvestTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropCalendar;
