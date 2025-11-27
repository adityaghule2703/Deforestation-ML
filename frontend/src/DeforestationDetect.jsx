import React, { useState } from "react";

export default function DeforestationCompare() {
  const [beforeImg, setBeforeImg] = useState(null);
  const [afterImg, setAfterImg] = useState(null);
  const [heatmap, setHeatmap] = useState(null);
  const [result, setResult] = useState("");

  const compareImages = async () => {
    if (!beforeImg || !afterImg) return alert("Upload both images.");

    const formData = new FormData();
    formData.append("before", beforeImg);
    formData.append("after", afterImg);

    const res = await fetch("http://localhost:8000/compare", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResult(`${data.status} (Loss: ${data.loss_percent}%)`);
    setHeatmap("data:image/jpeg;base64," + data.heatmap);
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h2>🌲 Deforestation Change Detection</h2>

      <div>
        <p>Upload BEFORE Image</p>
        <input type="file" onChange={(e) => setBeforeImg(e.target.files[0])} />

        <p>Upload AFTER Image</p>
        <input type="file" onChange={(e) => setAfterImg(e.target.files[0])} />
      </div>

      <button onClick={compareImages} style={{ marginTop: "20px", padding: "10px 20px" }}>
        Analyze
      </button>

      {result && <h3 style={{ marginTop: "20px" }}>{result}</h3>}

      {heatmap && (
        <div style={{ marginTop: "20px" }}>
          <h4>Heatmap (Red = Loss)</h4>
          <img src={heatmap} alt="heatmap" style={{ width: "350px" }} />
        </div>
      )}
    </div>
  );
}
