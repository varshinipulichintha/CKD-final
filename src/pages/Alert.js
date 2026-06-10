import { useState } from "react";

export default function Alert() {
  const [file, setFile]       = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f && (f.type === "text/csv" || f.name.endsWith(".csv"))) {
      setFile(f);
      setResults(null);
      setError(null);
    } else {
      alert("Upload CSV only");
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://localhost:4000/api/predict-hypotension", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Server error");
      }

      const data = await res.json();
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <h1 className="text-3xl font-bold mb-2 text-red-500">
        ⚠ Alert Monitoring
      </h1>
      <p className="mb-6 text-gray-600">LSTM-based hypotension risk prediction</p>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Upload */}
        <div className="card">
          <h2 className="font-semibold mb-4">Data Upload</h2>
          <div className="border-2 border-dashed p-10 text-center rounded-lg">
            <p className="font-medium">Upload CSV File</p>
            <input type="file" accept=".csv" onChange={handleFileChange} className="mt-4" />
          </div>
          {file && <p className="mt-4 text-green-600">✔ {file.name} uploaded</p>}
          {error && <p className="mt-2 text-red-500">✘ {error}</p>}
          <button
            className="btn w-full mt-4"
            onClick={handleAnalyze}
            disabled={!file || loading}
          >
            {loading ? "Analyzing…" : "Analyze"}
          </button>
        </div>

        {/* Results */}
        <div className="card">
          <h2 className="font-semibold mb-4">Prediction Results</h2>

          {!results ? (
            <p className="text-gray-500 text-center mt-10">
              {loading ? "Running LSTM model…" : "Upload file to see results"}
            </p>
          ) : (
            <>
              <div className="flex gap-4 mb-4">
                <div className="card text-center flex-1">
                  <p className="text-2xl font-bold text-red-500">{results.high_risk_count}</p>
                  <p>High Risk</p>
                </div>
                <div className="card text-center flex-1">
                  <p className="text-2xl font-bold">{results.total}</p>
                  <p>Total Windows</p>
                </div>
              </div>

              <div className="overflow-y-auto max-h-64">
                {results.predictions
                  .filter((p) => p.risk === "High")   // show high-risk only; remove filter to show all
                  .map((p, i) => (
                    <div
                      key={i}
                      className="border border-red-400 bg-red-50 p-4 rounded mb-2 flex justify-between"
                    >
                      <span>T+{p.time_min} min (row {p.row})</span>
                      <span className="text-red-600 font-bold">
                        {(p.prob * 100).toFixed(0)}%
                      </span>
                    </div>
                  ))}
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}