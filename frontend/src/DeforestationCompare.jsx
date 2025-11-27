import React, { useState } from "react";

export default function DeforestationCompare() {
  const [beforeImg, setBeforeImg] = useState(null);
  const [afterImg, setAfterImg] = useState(null);
  const [previewBefore, setPreviewBefore] = useState(null);
  const [previewAfter, setPreviewAfter] = useState(null);
  const [heatmap, setHeatmap] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleBefore = (e) => {
    setBeforeImg(e.target.files[0]);
    setPreviewBefore(URL.createObjectURL(e.target.files[0]));
  };

  const handleAfter = (e) => {
    setAfterImg(e.target.files[0]);
    setPreviewAfter(URL.createObjectURL(e.target.files[0]));
  };

  const compareImages = async () => {
    if (!beforeImg || !afterImg) return alert("Upload both images first.");

    const formData = new FormData();
    formData.append("before", beforeImg);
    formData.append("after", afterImg);

    setLoading(true);

    const res = await fetch("http://localhost:8000/compare", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResult(`${data.status} (Forest Loss: ${data.loss_percent}%)`);
    setHeatmap("data:image/jpeg;base64," + data.heatmap);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="text-4xl">🌍</div>
            <h1 className="text-4xl font-bold text-gray-800">Deforestation Monitoring System</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload BEFORE & AFTER satellite images to detect forest loss and monitor environmental changes
          </p>
        </div>

        {/* Upload Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Before Image */}
          <div className="bg-white rounded-2xl border border-green-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-gray-800">Before Image</h3>
            </div>
            
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-green-300 rounded-xl cursor-pointer bg-green-50 hover:bg-green-100 transition-colors duration-200">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-8 h-8 mb-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                <p className="mb-2 text-sm text-gray-600">Click to upload before image</p>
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

          {/* After Image */}
          <div className="bg-white rounded-2xl border border-green-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-gray-800">After Image</h3>
            </div>
            
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-green-300 rounded-xl cursor-pointer bg-green-50 hover:bg-green-100 transition-colors duration-200">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-8 h-8 mb-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                <p className="mb-2 text-sm text-gray-600">Click to upload after image</p>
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

        {/* Analyze Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={compareImages}
            disabled={loading || !beforeImg || !afterImg}
            className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 ${
              loading || !beforeImg || !afterImg
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700"
            }`}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing Changes...
              </div>
            ) : (
              "Analyze Changes"
            )}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="bg-white rounded-2xl border border-green-200 p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Analysis Result</h2>
            <div className="text-center">
              <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${
                result.includes("High") 
                  ? "bg-red-100 text-red-800" 
                  : result.includes("Medium")
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-green-100 text-green-800"
              }`}>
                <div className={`w-3 h-3 rounded-full ${
                  result.includes("High") 
                    ? "bg-red-500" 
                    : result.includes("Medium")
                    ? "bg-yellow-500"
                    : "bg-green-500"
                }`}></div>
                <span className="text-lg font-semibold">{result}</span>
              </div>
            </div>
          </div>
        )}

        {/* Heatmap */}
        {heatmap && (
          <div className="bg-white rounded-2xl border border-green-200 p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              Forest Loss Heatmap <span className="text-red-500">(Red = Forest Loss)</span>
            </h3>
            <div className="flex justify-center">
              <img 
                src={heatmap} 
                alt="heatmap" 
                className="max-w-full h-auto rounded-lg border border-green-200"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}