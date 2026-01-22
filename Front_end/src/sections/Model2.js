import React, { useState } from "react";
import bg2 from "../assets/img/bg2.jpg";

// Value limits based on fertilizer recommendation dataset
const LIMITS = {
  Temparature: { min: 10, max: 50, label: "Temperature", unit: "°C" },
  Humidity: { min: 10, max: 100, label: "Humidity", unit: "%" },
  Moisture: { min: 10, max: 100, label: "Moisture", unit: "%" },
  Nitrogen: { min: 0, max: 140, label: "Nitrogen", unit: "kg/ha" },
  Potassium: { min: 0, max: 205, label: "Potassium", unit: "kg/ha" },
  Phosphorous: { min: 0, max: 145, label: "Phosphorous", unit: "kg/ha" },
};

// Input field icons as SVG components
const FieldIcons = {
  Temparature: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Humidity: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 2.015-4 4.5S9.79 17 12 17s4-2.015 4-4.5S14.21 8 12 8z" />
    </svg>
  ),
  Moisture: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  ),
  Nitrogen: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  Potassium: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
    </svg>
  ),
  Phosphorous: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
};

function Form({ onSubmit }) {
  const [formValues, setFormValues] = useState({
    Temparature: null,
    Humidity: null,
    Moisture: null,
    Nitrogen: null,
    Potassium: null,
    Phosphorous: null,
    Soil_Type: "Loamy",
    Crop_Type: "Sugarcane",
  });
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);

  const validateField = (name, value) => {
    const limit = LIMITS[name];
    if (!limit) return null;
    const num = parseFloat(value);
    if (isNaN(num)) return null;
    if (num < limit.min) return `Min: ${limit.min}`;
    if (num > limit.max) return `Max: ${limit.max}`;
    return null;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const limit = LIMITS[name];
    
    // For select fields (no limit), just update
    if (!limit) {
      setFormValues({ ...formValues, [name]: value });
      return;
    }
    
    // Allow empty value or valid number input
    if (value === "" || value === "-" || value === "." || /^-?\d*\.?\d*$/.test(value)) {
      const num = parseFloat(value);
      
      // Block if exceeds maximum, but allow typing towards minimum
      if (value !== "" && !isNaN(num) && num > limit.max) {
        setErrors({ ...errors, [name]: `Max: ${limit.max}` });
        return; // Don't update value if exceeds max
      }
      
      setFormValues({ ...formValues, [name]: value });
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let hasError = false;
    const newErrors = {};
    Object.keys(LIMITS).forEach(key => {
      const err = validateField(key, formValues[key]);
      if (err) { newErrors[key] = err; hasError = true; }
    });
    setErrors(newErrors);
    if (!hasError) onSubmit(formValues);
  };

  const renderInputField = (name, step = "1") => {
    const limit = LIMITS[name];
    const isError = errors[name];
    const isFocused = focusedField === name;
    const currentValue = formValues[name] || "";
    
    return (
      <div key={name} className="relative group">
        <div className={`
          relative bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden
          transition-all duration-300 border-2
          ${isError ? 'border-red-400 shadow-red-500/20' : isFocused ? 'border-emerald-400 shadow-emerald-500/30' : 'border-white/20 hover:border-white/40'}
          ${isFocused ? 'shadow-lg' : 'shadow-md'}
        `}>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/10">
            <span className="text-emerald-300">{FieldIcons[name]}</span>
            <span className="text-white/90 text-sm font-medium">{limit.label}</span>
            {limit.unit && <span className="text-white/50 text-xs ml-auto">{limit.unit}</span>}
          </div>
          
          <div className="p-3">
            <input
              type="text"
              id={name}
              name={name}
              value={currentValue}
              placeholder={`${limit.min} - ${limit.max}`}
              className="w-full bg-transparent text-white text-lg font-semibold placeholder-white/50 
                         focus:outline-none appearance-none caret-white"
              required
              inputMode="decimal"
              onChange={handleInputChange}
              onFocus={() => setFocusedField(name)}
              onBlur={() => setFocusedField(null)}
            />
          </div>
          
          <div className="px-4 pb-2 flex justify-between text-xs text-white/40">
            <span>Min: {limit.min}</span>
            <span>Max: {limit.max}</span>
          </div>
        </div>
        
        {isError && (
          <div className="absolute -bottom-5 left-0 text-red-300 text-xs flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors[name]}
          </div>
        )}
      </div>
    );
  };

  const renderSelectField = (name, label, icon, options) => {
    const isFocused = focusedField === name;
    const currentValue = formValues[name] || "";
    
    return (
      <div key={name} className="relative group">
        <div className={`
          relative bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden
          transition-all duration-300 border-2
          ${isFocused ? 'border-emerald-400 shadow-emerald-500/30 shadow-lg' : 'border-white/20 hover:border-white/40 shadow-md'}
        `}>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/10">
            <span className="text-emerald-300">{icon}</span>
            <span className="text-white/90 text-sm font-medium">{label}</span>
          </div>
          
          <div className="p-3 relative">
            <select
              id={name}
              name={name}
              value={currentValue}
              className="w-full bg-transparent text-white text-lg font-semibold 
                         focus:outline-none appearance-none cursor-pointer pr-8"
              required
              onChange={handleInputChange}
              onFocus={() => setFocusedField(name)}
              onBlur={() => setFocusedField(null)}
            >
              {options.map(opt => (
                <option key={opt} value={opt} className="bg-emerald-800 text-white">{opt}</option>
              ))}
            </select>
            {/* Dropdown Arrow */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const soilTypes = ["Loamy", "Sandy", "Clayey", "Black", "Red"];
  const cropTypes = ["Sugarcane", "Cotton", "Millets", "Paddy", "Pulses", "Wheat", "Tobacco", "Barley", "Oil seeds", "Ground Nuts", "Maize"];

  return (
    <div className="flex items-center justify-center min-h-screen w-full py-8">
      <form onSubmit={handleSubmit} className="w-full max-w-6xl mx-4">
        <div className="relative bg-gradient-to-br from-emerald-700 via-green-700 to-teal-800 rounded-3xl shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -translate-y-32 translate-x-32 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl translate-y-32 -translate-x-32 pointer-events-none"></div>
          
          <div className="relative p-8 md:p-12">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full mb-4">
                <svg className="w-6 h-6 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <span className="text-emerald-200 text-sm font-medium">AI-Powered Analysis</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Fertilizer Recommendation
              </h2>
              <p className="text-emerald-100/70 max-w-lg mx-auto">
                Enter your soil and environmental data to get personalized fertilizer suggestions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
              {renderInputField("Temparature", "0.1")}
              {renderInputField("Humidity")}
              {renderInputField("Moisture")}
              {renderInputField("Nitrogen")}
              {renderInputField("Potassium")}
              {renderInputField("Phosphorous")}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-10">
              {renderSelectField(
                "Soil_Type", 
                "Soil Type", 
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
                soilTypes
              )}
              {renderSelectField(
                "Crop_Type", 
                "Crop Type", 
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
                cropTypes
              )}
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="group relative px-10 py-4 bg-white text-emerald-700 font-bold text-lg rounded-xl
                         shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1
                         flex items-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">Get Recommendations</span>
                <svg className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-teal-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

function ResultCard({ result, onBack }) {
  return (
    <div className="flex items-center justify-center min-h-screen w-full py-8">
      <div className="w-full max-w-5xl mx-4">
        <div className="relative bg-gradient-to-br from-emerald-700 via-green-700 to-teal-800 rounded-3xl shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -translate-y-32 translate-x-32 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl translate-y-32 -translate-x-32 pointer-events-none"></div>
          
          <div className="relative p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full mb-4">
                <svg className="w-6 h-6 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-emerald-200 text-sm font-medium">Analysis Complete</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Fertilizer Recommendation
              </h2>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={bg2}
                    alt="Recommended Fertilizer"
                    className="w-full h-64 md:h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
              </div>

              <div className="w-full md:w-1/2 text-center md:text-left">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                  <p className="text-emerald-200 text-sm font-medium mb-2">Recommended Fertilizer</p>
                  <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    {result}
                  </h3>
                  <div className="h-1 w-20 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mx-auto md:mx-0"></div>
                </div>
                
                <p className="text-emerald-100/80 text-sm leading-relaxed mb-6">
                  This recommendation is based on the soil and environmental data you provided. 
                  Results may vary depending on local conditions. Consider consulting with local 
                  agricultural experts for best results.
                </p>

                <button
                  onClick={onBack}
                  className="group relative px-8 py-3 bg-white text-emerald-700 font-bold rounded-xl
                           shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1
                           flex items-center gap-3 mx-auto md:mx-0"
                >
                  <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                  <span>Try Another</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Model2() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFormSubmit = async (formValues) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        "https://karthikfertapi.onrender.com/predict",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formValues),
        }
      );
      const data = await response.json();
      setResponse(data.result);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error);
      setError("Failed to get prediction. Please try again.");
      setLoading(false);
    }
  };

  const handleBack = () => {
    setResponse(null);
    setError(null);
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full">
      {loading ? (
        <div className="w-full max-w-4xl mx-4">
          <div className="relative bg-gradient-to-br from-emerald-700 via-green-700 to-teal-800 rounded-3xl shadow-2xl p-12">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -translate-y-32 translate-x-32 pointer-events-none"></div>
            <div className="flex flex-col items-center justify-center gap-6">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-emerald-300/30 rounded-full"></div>
                <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-white rounded-full animate-spin"></div>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">Analyzing Your Data</h3>
                <p className="text-emerald-100/70">Our AI is processing your inputs...</p>
              </div>
            </div>
          </div>
        </div>
      ) : error ? (
        <div className="w-full max-w-4xl mx-4">
          <div className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-800 rounded-3xl shadow-2xl p-12">
            <div className="flex flex-col items-center justify-center gap-6">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">Something Went Wrong</h3>
                <p className="text-red-100/70 mb-4">{error}</p>
                <button
                  onClick={handleBack}
                  className="px-6 py-3 bg-white text-red-700 font-semibold rounded-xl hover:bg-red-50 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : response ? (
        <ResultCard result={response} onBack={handleBack} />
      ) : (
        <Form onSubmit={handleFormSubmit} />
      )}
    </div>
  );
}
