import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1629226632546-55402bd7cd2d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
      title: "AI-Powered Change Detection",
      description: "Advanced computer vision algorithms detect forest cover changes from satellite imagery",
      stats: "Real-time Analysis"
    },
    {
      image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80",
      title: "Vegetation Health Monitoring",
      description: "HSV-based analysis tracks vegetation saturation changes over time",
      stats: "Precision Monitoring"
    },
    {
      image: "https://images.unsplash.com/photo-1514344145236-5aec4a139f90?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1331",
      title: "Interactive Heatmap Visualization",
      description: "Visual forest loss detection with detailed change analysis",
      stats: "Clear Insights"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const sliderContainerStyle = {
    position: 'relative',
    width: '100%',
    height: '350px',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 20px 40px -12px rgba(0, 0, 0, 0.2)'
  };

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center'
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.5rem'
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
     
      <section className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center md:mt-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Monitor Forest
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> Changes</span>
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Upload before and after satellite images to detect deforestation using advanced computer vision and vegetation analysis algorithms.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Link
                to="/detect"
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold text-base hover:from-green-600 hover:to-emerald-700 transition-all duration-200 text-center"
              >
                Start Detection
              </Link>
              <Link
                to="/about"
                className="border border-green-500 text-green-600 px-6 py-3 rounded-lg font-semibold text-base hover:bg-green-50 transition-all duration-200 text-center"
              >
                Learn More
              </Link>
            </div>
            
          
            <div className="grid grid-cols-3 ml-2">
              <div className="">
                <div className="text-xl font-bold text-green-600">HSV</div>
                <div className="text-xs text-gray-600">Analysis</div>
              </div>
              <div className="">
                <div className="text-xl font-bold text-green-600">Real-time</div>
                <div className="text-xs text-gray-600">Processing</div>
              </div>
              <div className="">
                <div className="text-xl font-bold text-green-600">Heatmaps</div>
                <div className="text-xs text-gray-600">Visualization</div>
              </div>
            </div>
          </div>

    
          <div style={sliderContainerStyle}>
            <img 
              src={slides[currentSlide].image} 
              alt={slides[currentSlide].title}
              style={imageStyle}
            />
            <div style={overlayStyle}>
              <div className="text-center text-white">
                <h2 className="text-2xl font-bold mb-3">{slides[currentSlide].title}</h2>
                <p className="text-base mb-3">{slides[currentSlide].description}</p>
                <div className="text-xl font-bold text-green-300">{slides[currentSlide].stats}</div>
                
              
                <div className="flex justify-center space-x-2 mt-6">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">How Our Detection Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">📤</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-sm">Upload Images</h3>
            <p className="text-xs text-gray-600">Upload before and after satellite images</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🎨</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-sm">HSV Analysis</h3>
            <p className="text-xs text-gray-600">Convert to HSV color space for vegetation analysis</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">📊</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-sm">Change Detection</h3>
            <p className="text-xs text-gray-600">Compare saturation channels for forest loss</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🔥</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-sm">Heatmap Results</h3>
            <p className="text-xs text-gray-600">Visual representation of detected changes</p>
          </div>
        </div>
      </section>

    
      <section className="mb-12">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-8 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Advanced Computer Vision Technology</h2>
              <p className="text-green-100 text-base mb-6">
                Our system uses HSV color space analysis and computer vision algorithms to detect vegetation 
                changes between satellite images. By analyzing saturation channels, we can identify areas 
                of potential deforestation with high precision.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold mb-1">HSV</div>
                  <div className="text-green-200 text-sm">Color Analysis</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-1">Real-time</div>
                  <div className="text-green-200 text-sm">Processing</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-1">Heatmaps</div>
                  <div className="text-green-200 text-sm">Visualization</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-1">OpenCV</div>
                  <div className="text-green-200 text-sm">Technology</div>
                </div>
              </div>
            </div>
            
            <div style={sliderContainerStyle}>
              <img 
                src="https://images.unsplash.com/photo-1612015747617-0092215000e5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1025" 
                alt="Computer vision analysis"
                style={imageStyle}
              />
              <div style={overlayStyle}>
                <div className="text-center text-white">
                  <h3 className="text-xl font-bold">Image Processing</h3>
                  <p className="text-base">Advanced computer vision algorithms</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-green-200 p-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🔄</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">Before/After Comparison</h3>
            <p className="text-gray-600 text-xs text-center">
              Upload two images from different time periods to detect vegetation changes and potential deforestation.
            </p>
          </div>
          
          <div className="bg-white rounded-xl border border-green-200 p-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🎯</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">Precision Analysis</h3>
            <p className="text-gray-600 text-xs text-center">
              HSV color space analysis provides accurate detection of vegetation saturation changes.
            </p>
          </div>
          
          <div className="bg-white rounded-xl border border-green-200 p-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">📈</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">Visual Reports</h3>
            <p className="text-gray-600 text-xs text-center">
              Interactive heatmaps and detailed metrics help understand the extent of forest changes.
            </p>
          </div>
        </div>
      </section>

    
      <section className="mb-12">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Start Monitoring Forest Changes Today</h2>
          <p className="text-green-100 text-base mb-6 max-w-2xl mx-auto">
            Upload your satellite images and get immediate insights into vegetation changes and potential deforestation areas.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/detect"
              className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold text-base hover:bg-green-50 transition-all duration-200"
            >
              Analyze Images
            </Link>
            <Link
              to="/about"
              className="border border-white text-white px-6 py-3 rounded-lg font-semibold text-base hover:bg-green-400 transition-all duration-200"
            >
              Learn How It Works
            </Link>
          </div>
        </div>
      </section>

  
      <section className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl p-6 text-white">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="flex items-center mb-4 lg:mb-0">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
              <span className="text-2xl">🚨</span>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Detected Forest Loss?</h3>
              <p className="text-red-100 text-sm">Take immediate action to investigate and report potential deforestation activities</p>
            </div>
          </div>
          <Link
            to="/detect"
            className="bg-white text-red-600 px-5 py-2 rounded-lg font-semibold text-base hover:bg-red-50 transition-all duration-200 whitespace-nowrap"
          >
            🚨 Check Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;