import React, { useState, useEffect } from 'react';

const Detect = () => {
  const [beforeImg, setBeforeImg] = useState(null);
  const [afterImg, setAfterImg] = useState(null);
  const [previewBefore, setPreviewBefore] = useState(null);
  const [previewAfter, setPreviewAfter] = useState(null);
  const [heatmap, setHeatmap] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [error, setError] = useState(null);
  const [detectionHistory, setDetectionHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);


  useEffect(() => {
    fetchDetectionHistory();
  }, []);

  const fetchDetectionHistory = async () => {
    try {
      const res = await fetch("http://localhost:8000/detection-history?limit=10");
      if (res.ok) {
        const data = await res.json();
        setDetectionHistory(data.history || []);
      }
    } catch (error) {
      console.error("Error fetching detection history:", error);
    }
  };

  const handleBefore = (e) => {
    setBeforeImg(e.target.files[0]);
    setPreviewBefore(URL.createObjectURL(e.target.files[0]));
    setError(null);
  };

  const handleAfter = (e) => {
    setAfterImg(e.target.files[0]);
    setPreviewAfter(URL.createObjectURL(e.target.files[0]));
    setError(null);
  };

  const compareImages = async () => {
    if (!beforeImg || !afterImg) {
      setError("Please upload both images first.");
      return;
    }

    const formData = new FormData();
    formData.append("before", beforeImg);
    formData.append("after", afterImg);

    setLoading(true);
    setAnalysisData(null);
    setError(null);

    try {
      const res = await fetch("http://localhost:8000/compare", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail || "Server error occurred");
      }

      const data = await res.json();
      setResult(`${data.status} (Forest Loss: ${data.loss_percent}%)`);
      setHeatmap("data:image/jpeg;base64," + data.heatmap);
      setAnalysisData(data);
      

      fetchDetectionHistory();
    } catch (error) {
      console.error("Error:", error);
      setError(error.message || "Error analyzing images. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  const getSafeValue = (obj, path, defaultValue = 'N/A') => {
    try {
      const keys = path.split('.');
      let result = obj;
      for (const key of keys) {
        result = result[key];
        if (result === undefined || result === null) return defaultValue;
      }
      return result;
    } catch {
      return defaultValue;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'red';
      case 'medium': return 'orange';
      case 'low': return 'green';
      default: return 'gray';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <section className="mb-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Deforestation
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> Detection</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Upload before and after satellite images to detect forest loss and monitor environmental changes using AI-powered analysis
          </p>
        </div>
      </section>

   
      <div className="flex justify-between items-center mb-6">
        <div></div>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg font-semibold text-sm hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
        >
          {showHistory ? '📋 Hide History' : '📋 View History'}
        </button>
      </div>


      {showHistory && (
        <section className="mb-12">
          <div className="bg-white rounded-xl border border-green-200 p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Detection History</h2>
            
            {detectionHistory.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                <p>No detection history yet. Analyze some images to see your history here.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Date & Time</th>
                      <th className="text-left py-3 px-4">Before Image</th>
                      <th className="text-left py-3 px-4">After Image</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Forest Loss</th>
                      <th className="text-left py-3 px-4">Confidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detectionHistory.map((record) => (
                      <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">{formatDate(record.created_at)}</td>
                        <td className="py-3 px-4 text-blue-600">{record.before_filename}</td>
                        <td className="py-3 px-4 text-blue-600">{record.after_filename}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            record.severity === 'high' 
                              ? 'bg-red-100 text-red-800'
                              : record.severity === 'medium'
                              ? 'bg-orange-100 text-orange-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-semibold">{record.loss_percent}%</td>
                        <td className="py-3 px-4">{record.confidence_score}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      )}

   
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-red-400 text-xl">⚠️</span>
            </div>
            <div className="ml-3">
              <h3 className="text-red-800 font-medium">Error</h3>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        </div>
      )}

    
      <section className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
       
          <div className="bg-white rounded-xl border border-green-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <h3 className="font-semibold text-gray-800 text-lg">Before Image</h3>
            </div>
            
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-green-300 rounded-lg cursor-pointer bg-green-50 hover:bg-green-100 transition-all duration-200">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-8 h-8 mb-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                <p className="mb-2 text-sm text-gray-600">Click to upload before image</p>
                <p className="text-xs text-gray-500">Satellite or aerial imagery</p>
              </div>
              <input type="file" className="hidden" onChange={handleBefore} />
            </label>

            {previewBefore && (
              <div className="mt-4">
                <div className="text-sm text-gray-600 mb-2">Preview:</div>
                <img 
                  src={previewBefore} 
                  alt="before" 
                  className="w-full h-64 object-cover rounded-lg border border-green-200"
                />
              </div>
            )}
          </div>

       
          <div className="bg-white rounded-xl border border-green-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <h3 className="font-semibold text-gray-800 text-lg">After Image</h3>
            </div>
            
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-green-300 rounded-lg cursor-pointer bg-green-50 hover:bg-green-100 transition-all duration-200">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-8 h-8 mb-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                <p className="mb-2 text-sm text-gray-600">Click to upload after image</p>
                <p className="text-xs text-gray-500">Recent satellite or aerial imagery</p>
              </div>
              <input type="file" className="hidden" onChange={handleAfter} />
            </label>

            {previewAfter && (
              <div className="mt-4">
                <div className="text-sm text-gray-600 mb-2">Preview:</div>
                <img 
                  src={previewAfter} 
                  alt="after" 
                  className="w-full h-64 object-cover rounded-lg border border-green-200"
                />
              </div>
            )}
          </div>
        </div>
      </section>

    
      <section className="mb-12">
        <div className="flex justify-center">
          <button
            onClick={compareImages}
            disabled={loading || !beforeImg || !afterImg}
            className={`px-8 py-4 rounded-lg font-semibold text-base transition-all duration-200 ${
              loading || !beforeImg || !afterImg
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 transform hover:scale-[1.02]"
            }`}
          >
            {loading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing Changes...
              </div>
            ) : (
              "Analyze Forest Changes"
            )}
          </button>
        </div>
      </section>


      {analysisData && (
        <section className="mb-12">
          <div className="bg-white rounded-xl border border-green-200 p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Analysis Results</h2>
            
          
            <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-t-lg font-medium text-sm transition-all ${
                  activeTab === 'overview'
                    ? 'bg-green-500 text-white'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                📊 Overview
              </button>
              <button
                onClick={() => setActiveTab('vegetation')}
                className={`px-4 py-2 rounded-t-lg font-medium text-sm transition-all ${
                  activeTab === 'vegetation'
                    ? 'bg-green-500 text-white'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                🌿 Vegetation Analysis
              </button>
              <button
                onClick={() => setActiveTab('water')}
                className={`px-4 py-2 rounded-t-lg font-medium text-sm transition-all ${
                  activeTab === 'water'
                    ? 'bg-green-500 text-white'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                💧 Water Analysis
              </button>
              <button
                onClick={() => setActiveTab('quality')}
                className={`px-4 py-2 rounded-t-lg font-medium text-sm transition-all ${
                  activeTab === 'quality'
                    ? 'bg-green-500 text-white'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                📷 Image Quality
              </button>
            </div>

     
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full ${
                    getSafeValue(analysisData, 'severity') === 'high'
                      ? "bg-red-50 text-red-800 border border-red-200" 
                      : getSafeValue(analysisData, 'severity') === 'medium'
                      ? "bg-orange-50 text-orange-800 border border-orange-200"
                      : "bg-green-50 text-green-800 border border-green-200"
                  }`}>
                    <div className={`w-3 h-3 rounded-full ${
                      getSafeValue(analysisData, 'severity') === 'high'
                        ? "bg-red-500" 
                        : getSafeValue(analysisData, 'severity') === 'medium'
                        ? "bg-orange-500"
                        : "bg-green-500"
                    }`}></div>
                    <span className="font-semibold text-lg">{getSafeValue(analysisData, 'status', 'Analysis Complete')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-600 mb-1">{getSafeValue(analysisData, 'loss_percent', 0)}%</div>
                    <div className="text-sm text-gray-600">Forest Loss</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{getSafeValue(analysisData, 'detailed_metrics.affected_area_hectares', 0)} ha</div>
                    <div className="text-sm text-gray-600">Affected Area</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="text-2xl font-bold text-purple-600 mb-1">{getSafeValue(analysisData, 'detailed_metrics.confidence_score', 0)}%</div>
                    <div className="text-sm text-gray-600">Confidence Score</div>
                  </div>
                </div>

      
                {analysisData.heatmap && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                      Forest Loss Heatmap <span className="text-red-500 text-sm">(Red areas indicate forest loss)</span>
                    </h3>
                    <div className="flex justify-center">
                      <img 
                        src={"data:image/jpeg;base64," + analysisData.heatmap} 
                        alt="heatmap" 
                        className="max-w-full h-auto rounded-lg border border-green-200 shadow-sm"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'vegetation' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-600 mb-1">
                      {getSafeValue(analysisData, 'vegetation_analysis.vegetation_loss_percent', 0)}%
                    </div>
                    <div className="text-sm text-gray-600">Vegetation Loss</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                      {getSafeValue(analysisData, 'change_statistics.structural_similarity', 0)}
                    </div>
                    <div className="text-sm text-gray-600">Similarity Index</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="text-2xl font-bold text-orange-600 mb-1">
                      {getSafeValue(analysisData, 'change_statistics.change_intensity', 'Unknown')}
                    </div>
                    <div className="text-sm text-gray-600">Change Intensity</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {analysisData.vegetation_analysis?.before_vegetation && (
                    <div className="text-center">
                      <h4 className="font-semibold text-gray-800 mb-2">Before Vegetation</h4>
                      <img 
                        src={"data:image/jpeg;base64," + analysisData.vegetation_analysis.before_vegetation} 
                        alt="before vegetation" 
                        className="w-full h-48 object-cover rounded-lg border border-green-200"
                      />
                    </div>
                  )}
                  {analysisData.vegetation_analysis?.after_vegetation && (
                    <div className="text-center">
                      <h4 className="font-semibold text-gray-800 mb-2">After Vegetation</h4>
                      <img 
                        src={"data:image/jpeg;base64," + analysisData.vegetation_analysis.after_vegetation} 
                        alt="after vegetation" 
                        className="w-full h-48 object-cover rounded-lg border border-green-200"
                      />
                    </div>
                  )}
                  {analysisData.vegetation_analysis?.vegetation_change && (
                    <div className="text-center">
                      <h4 className="font-semibold text-gray-800 mb-2">Vegetation Change</h4>
                      <img 
                        src={"data:image/jpeg;base64," + analysisData.vegetation_analysis.vegetation_change} 
                        alt="vegetation change" 
                        className="w-full h-48 object-cover rounded-lg border border-green-200"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

      
            {activeTab === 'water' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {getSafeValue(analysisData, 'water_bodies.before_water_area', 0)}%
                    </div>
                    <div className="text-lg font-semibold text-gray-800">Before Water Coverage</div>
                    <div className="text-sm text-gray-600 mt-2">Initial water body area</div>
                  </div>
                  <div className="text-center p-6 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {getSafeValue(analysisData, 'water_bodies.after_water_area', 0)}%
                    </div>
                    <div className="text-lg font-semibold text-gray-800">After Water Coverage</div>
                    <div className="text-sm text-gray-600 mt-2">Current water body area</div>
                  </div>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💧</span>
                    <div>
                      <h4 className="font-semibold text-yellow-800">Water Body Analysis</h4>
                      <p className="text-yellow-700 text-sm">
                        Water coverage changes can indicate environmental impacts from deforestation
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

      
            {activeTab === 'quality' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-gray-800 mb-3 text-center">Before Image Quality</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Contrast:</span>
                        <span className="font-semibold">{getSafeValue(analysisData, 'image_quality.before.contrast', 0)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Brightness:</span>
                        <span className="font-semibold">{getSafeValue(analysisData, 'image_quality.before.brightness', 0)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Sharpness:</span>
                        <span className="font-semibold">{getSafeValue(analysisData, 'image_quality.before.sharpness', 0)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-gray-800 mb-3 text-center">After Image Quality</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Contrast:</span>
                        <span className="font-semibold">{getSafeValue(analysisData, 'image_quality.after.contrast', 0)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Brightness:</span>
                        <span className="font-semibold">{getSafeValue(analysisData, 'image_quality.after.brightness', 0)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Sharpness:</span>
                        <span className="font-semibold">{getSafeValue(analysisData, 'image_quality.after.sharpness', 0)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">📊</span>
                    <div>
                      <h4 className="font-semibold text-green-800">Quality Assessment</h4>
                      <p className="text-green-700 text-sm">
                        Higher contrast and sharpness values indicate better image quality for analysis
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

  
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">How Detection Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">📤</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-sm">Upload Images</h3>
            <p className="text-xs text-gray-600">Provide before and after satellite imagery</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🧠</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-sm">AI Analysis</h3>
            <p className="text-xs text-gray-600">Machine learning detects vegetation changes</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🔥</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-sm">Heatmap Generation</h3>
            <p className="text-xs text-gray-600">Visual representation of forest loss</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">📊</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-sm">Detailed Report</h3>
            <p className="text-xs text-gray-600">Quantitative analysis and insights</p>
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
              <h3 className="text-xl font-bold mb-1">Detected Deforestation?</h3>
              <p className="text-red-100 text-sm">Report illegal logging activities immediately to help save our forests</p>
            </div>
          </div>
          <button className="bg-white text-red-600 px-5 py-2 rounded-lg font-semibold text-base hover:bg-red-50 transition-all duration-200 whitespace-nowrap">
            🚨 Report Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Detect;