import React, { useState } from "react";
import bg2 from "../assets/img/bg2.jpg";

// File validation limits
const FILE_LIMITS = {
  maxSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
};

// Supported crops for disease detection
const SUPPORTED_CROPS = ["Potato"];

function Form({ onSubmit }) {
  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    processFile(file);
  };

  const processFile = (file) => {
    setError("");
    
    if (!file) return;
    
    if (!FILE_LIMITS.allowedTypes.includes(file.type)) {
      setError("Please upload a valid image (JPG, PNG, GIF, WEBP)");
      return;
    }
    
    if (file.size > FILE_LIMITS.maxSize) {
      setError("File size must be less than 5MB");
      return;
    }
    
    setImage(file);
    setFileName(file.name);
    
    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!image) {
      setError("Please upload an image");
      return;
    }
    
    const formValues = {
      image: image,
    };
    onSubmit(formValues);
  };

  const clearImage = () => {
    setImage(null);
    setFileName("");
    setPreview(null);
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full py-8">
      <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-4">
        <div className="relative bg-gradient-to-br from-emerald-700 via-green-700 to-teal-800 rounded-3xl shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -translate-y-32 translate-x-32 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl translate-y-32 -translate-x-32 pointer-events-none"></div>
          
          <div className="relative p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full mb-4">
                <svg className="w-6 h-6 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-emerald-200 text-sm font-medium">AI-Powered Detection</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Potato Disease Detection
              </h2>
              <p className="text-emerald-100/70 max-w-lg mx-auto">
                Upload a potato leaf image to identify diseases instantly
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Supported Crops Info */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border-2 border-white/20">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/10">
                  <svg className="w-5 h-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span className="text-white/90 text-sm font-medium">Detectable Diseases</span>
                </div>
                <div className="p-4">
                  <div className="flex flex-wrap gap-2">
                    {['Bacterial Wilt', 'Early Blight', 'Late Blight', 'Nematode', 'Pests', 'Phytophthora', 'Virus'].map(disease => (
                      <span key={disease} className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/80">{disease}</span>
                    ))}
                  </div>
                  <p className="text-emerald-300 text-xs mt-2">✓ Also detects healthy plants</p>
                </div>
              </div>

              {/* File Info Card */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border-2 border-white/20">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/10">
                  <svg className="w-5 h-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-white/90 text-sm font-medium">Accepted Formats</span>
                </div>
                <div className="p-4">
                  <div className="flex flex-wrap gap-2">
                    {['JPG', 'PNG', 'GIF', 'WEBP'].map(format => (
                      <span key={format} className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/80">{format}</span>
                    ))}
                  </div>
                  <p className="text-white/50 text-xs mt-2">Maximum file size: 5MB</p>
                </div>
              </div>
            </div>

            {/* Upload Area */}
            <div className="mb-8">
              <label
                htmlFor="dropzone-file"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`
                  relative flex flex-col items-center justify-center w-full h-64 
                  border-2 border-dashed rounded-2xl cursor-pointer
                  transition-all duration-300
                  ${isDragging 
                    ? 'border-emerald-400 bg-emerald-500/20' 
                    : error 
                      ? 'border-red-400 bg-red-500/10' 
                      : preview
                        ? 'border-emerald-400 bg-white/5'
                        : 'border-white/30 bg-white/5 hover:bg-white/10 hover:border-white/50'}
                `}
              >
                {preview ? (
                  <div className="relative w-full h-full p-4">
                    <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-xl" />
                    <button
                      type="button"
                      onClick={(e) => { e.preventDefault(); clearImage(); }}
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <div className="absolute bottom-2 left-2 right-2 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2">
                      <p className="text-white text-sm truncate">{fileName}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <div className={`p-4 rounded-full mb-4 ${isDragging ? 'bg-emerald-500/30' : 'bg-white/10'}`}>
                      <svg className="w-10 h-10 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="mb-2 text-lg text-white">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-sm text-white/50">Upload a clear image of the affected leaf</p>
                  </div>
                )}
                <input
                  id="dropzone-file"
                  type="file"
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  onChange={handleInputChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 flex items-center gap-3 bg-red-500/20 border border-red-400/30 rounded-xl px-4 py-3">
                <svg className="w-5 h-5 text-red-300 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                className="group relative px-10 py-4 bg-white text-emerald-700 font-bold text-lg rounded-xl
                         shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1
                         flex items-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">Detect Disease</span>
                <svg className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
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
                Disease Detection Results
              </h2>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={bg2}
                    alt="Analyzed Sample"
                    className="w-full h-64 md:h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
              </div>

              <div className="w-full md:w-1/2 text-center md:text-left">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                  <p className="text-emerald-200 text-sm font-medium mb-2">Detected Condition</p>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {result}
                  </h3>
                  <div className="h-1 w-20 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mx-auto md:mx-0"></div>
                </div>
                
                <p className="text-emerald-100/80 text-sm leading-relaxed mb-6">
                  This analysis is based on visual patterns identified by our AI model. 
                  For accurate diagnosis and treatment, please consult with local 
                  agricultural experts or plant pathologists.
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
                  <span>Analyze Another</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Model3() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFormSubmit = async (formValues) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("image", formValues.image);

      const response = await fetch(
        "https://agriaibackend.onrender.com/upload/",
        {
          method: "POST",
          body: formData,
        }
      );
      
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
      
      const data = await response.json();
      console.log(data);
      
      if (data.class) {
        setResponse(data.class);
      } else if (data.error) {
        setError(data.error);
      } else {
        setError("Unexpected response from server");
      }
      setLoading(false);
    } catch (error) {
      console.error("Error:", error);
      setError("Failed to analyze image. The server might be starting up - please try again in a minute.");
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
                <h3 className="text-2xl font-bold text-white mb-2">Analyzing Image</h3>
                <p className="text-emerald-100/70">Our AI is scanning for disease patterns...</p>
                <p className="text-emerald-100/50 text-sm mt-2">This may take up to a minute if server is waking up...</p>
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
                <h3 className="text-2xl font-bold text-white mb-2">Analysis Failed</h3>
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
