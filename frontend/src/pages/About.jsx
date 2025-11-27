import React from 'react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  
      <section className="mb-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> ForestGuard</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Advanced AI-powered deforestation monitoring system using satellite imagery to protect our planet's vital forests
          </p>
        </div>
      </section>

     
      <section className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-base text-gray-600 mb-4">
              ForestGuard leverages cutting-edge satellite technology and artificial intelligence 
              to monitor deforestation in near real-time. Our system analyzes satellite imagery 
              from multiple sources to detect and alert about forest cover changes, enabling 
              rapid response to illegal logging and land clearance activities.
            </p>
            <p className="text-base text-gray-600">
              We provide governments, environmental organizations, and researchers with 
              actionable data to combat deforestation and promote sustainable forest management.
            </p>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-white h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold mb-2">"Real-time Monitoring,</div>
              <div className="text-xl">Timely Intervention"</div>
            </div>
          </div>
        </div>
      </section>

    
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Our Technology</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-green-200 p-4 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">📡</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">Satellite Imagery</h3>
            <p className="text-gray-600 text-xs">
              Utilizing Sentinel-2, Landsat 8/9, and MODIS data for comprehensive 
              multi-spectral analysis with 10-30 meter resolution
            </p>
          </div>

          <div className="bg-white rounded-xl border border-green-200 p-4 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🧠</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">AI Algorithms</h3>
            <p className="text-gray-600 text-xs">
              Deep learning models trained on millions of hectares to detect 
              deforestation patterns with 95%+ accuracy
            </p>
          </div>

          <div className="bg-white rounded-xl border border-green-200 p-4 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🌐</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">Cloud Processing</h3>
            <p className="text-gray-600 text-xs">
              Scalable cloud infrastructure processing terabytes of satellite 
              data daily for global coverage
            </p>
          </div>

          <div className="bg-white rounded-xl border border-green-200 p-4 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">⚡</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">Real-time Alerts</h3>
            <p className="text-gray-600 text-xs">
              Instant notifications and detailed reports when deforestation 
              activities are detected in monitored areas
            </p>
          </div>
        </div>
      </section>

      
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Monitoring Process</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-semibold">1</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1 text-sm">Data Acquisition</h3>
                <p className="text-gray-600 text-xs">
                  Daily collection of satellite imagery from multiple sources, 
                  including optical and radar satellites for all-weather monitoring
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-semibold">2</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1 text-sm">Change Detection</h3>
                <p className="text-gray-600 text-xs">
                  AI models compare current images with historical data to identify 
                  vegetation loss, logging roads, and land clearance activities
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-semibold">3</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1 text-sm">Verification</h3>
                <p className="text-gray-600 text-xs">
                  Automated verification using multiple data sources and 
                  manual review by forestry experts when needed
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-semibold">4</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1 text-sm">Alert Generation</h3>
                <p className="text-gray-600 text-xs">
                  Immediate alerts with precise coordinates, affected area size, 
                  and before/after imagery for rapid response
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-white h-80 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl mb-3">🛰️</div>
              <h3 className="text-xl font-bold mb-3">Satellite Monitoring</h3>
              <p className="text-green-100 text-sm">
                Continuous observation of forest cover changes across protected areas and biodiversity hotspots
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-white">
            <h2 className="text-2xl font-bold mb-4">Global Deforestation Crisis</h2>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                  <span className="text-sm">🔥</span>
                </div>
                <span className="text-sm">10 million hectares lost annually</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                  <span className="text-sm">🐯</span>
                </div>
                <span className="text-sm">80% of terrestrial biodiversity in forests</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                  <span className="text-sm">🌍</span>
                </div>
                <span className="text-sm">15% of global greenhouse gas emissions</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                  <span className="text-sm">⏰</span>
                </div>
                <span className="text-sm">50% of tropical deforestation is illegal</span>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Monitoring Matters</h2>
            <p className="text-base text-gray-600 mb-4">
              Deforestation continues at an alarming rate, with devastating impacts on 
              climate change, biodiversity, and indigenous communities. Traditional 
              ground-based monitoring is often too slow and limited in scale to effectively 
              combat illegal activities.
            </p>
            <p className="text-base text-gray-600">
              Our satellite-based monitoring system provides the scale, speed, and accuracy 
              needed to detect deforestation early, enabling authorities and conservation 
              groups to take timely action and hold perpetrators accountable.
            </p>
          </div>
        </div>
      </section>

   
      <section className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-white text-center mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="text-2xl font-bold mb-2">15M+</div>
            <div className="text-green-100 text-sm">Hectares Monitored</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-2">95%</div>
            <div className="text-green-100 text-sm">Detection Accuracy</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-2">72h</div>
            <div className="text-green-100 text-sm">Alert Response Time</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-2">100+</div>
            <div className="text-green-100 text-sm">Protected Areas</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;