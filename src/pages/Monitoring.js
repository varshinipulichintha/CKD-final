import { useState } from "react";

export default function Monitoring() {
  const [hasComplications, setHasComplications] = useState("");
  const [values, setValues] = useState({
    bp: "",
    hr: "",
    urea: "",
    creatinine: "",
    hemoglobin: "",
    duration: "",
  });

  const [result, setResult] = useState(null);

  const handlePredict = () => {
    if (!hasComplications) {
      alert("Select complications option");
      return;
    }

    if (Object.values(values).some((v) => v === "")) {
      alert("Fill all fields");
      return;
    }

    let score = 0;
    let warnings = [];

    if (values.bp < 90 || values.bp > 140) {
      score += 2;
      warnings.push("Abnormal Blood Pressure");
    }
    if (values.hr < 60 || values.hr > 100) {
      score += 1;
      warnings.push("Abnormal Heart Rate");
    }
    if (values.urea > 60) {
      score += 2;
      warnings.push("High Blood Urea");
    }
    if (values.creatinine > 5) {
      score += 2;
      warnings.push("High Creatinine");
    }
    if (values.hemoglobin < 10) {
      score += 1;
      warnings.push("Low Hemoglobin");
    }
    if (hasComplications === "yes") {
      score += 3;
    }

    let level = "Low";
    if (score >= 5) level = "High";
    else if (score >= 3) level = "Medium";

    setResult({ level, score, warnings });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      
      <h1 className="text-3xl font-bold mb-2 text-teal-600">
        ⚕ Dialysis Monitoring
      </h1>
      <p className="text-gray-600 mb-6">
        Monitor dialysis sessions and predict complications
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        {/* INPUT SECTION */}
        <div className="card">
          <h2 className="font-semibold mb-4">Clinical Values Input</h2>

          <label className="block mb-2">
            Are there complications?
          </label>

          <select
            className="input mb-4"
            value={hasComplications}
            onChange={(e) => setHasComplications(e.target.value)}
          >
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>

          <p className="mb-3 font-medium">Enter values:</p>

          <input className="input mb-2" placeholder="Blood Pressure"
            onChange={(e) => setValues({ ...values, bp: e.target.value })} />

          <input className="input mb-2" placeholder="Heart Rate"
            onChange={(e) => setValues({ ...values, hr: e.target.value })} />

          <input className="input mb-2" placeholder="Blood Urea"
            onChange={(e) => setValues({ ...values, urea: e.target.value })} />

          <input className="input mb-2" placeholder="Creatinine"
            onChange={(e) => setValues({ ...values, creatinine: e.target.value })} />

          <input className="input mb-2" placeholder="Hemoglobin"
            onChange={(e) => setValues({ ...values, hemoglobin: e.target.value })} />

          <input className="input mb-4" placeholder="Dialysis Duration"
            onChange={(e) => setValues({ ...values, duration: e.target.value })} />

          <button onClick={handlePredict} className="btn w-full">
            Predict Complications
          </button>
        </div>

        {/* RESULTS SECTION */}
        <div className="card">
          <h2 className="font-semibold mb-4">Prediction Results</h2>

          {!result ? (
            <p className="text-gray-500 text-center mt-10">
              Enter values to see results
            </p>
          ) : (
            <>
              {/* Risk Level */}
              <div className="p-4 rounded-lg mb-4 border">
                <p className="text-sm text-gray-500">Risk Level</p>
                <p
                  className={`text-xl font-bold ${
                    result.level === "High"
                      ? "text-red-500"
                      : result.level === "Medium"
                      ? "text-yellow-500"
                      : "text-green-500"
                  }`}
                >
                  {result.level}
                </p>
              </div>

              {/* Score Bar */}
              <div className="mb-4">
                <p className="text-sm mb-1">Risk Score: {result.score}/10</p>
                <div className="w-full h-2 bg-gray-200 rounded">
                  <div
                    className={`h-full rounded ${
                      result.level === "High"
                        ? "bg-red-500"
                        : result.level === "Medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                    style={{ width: `${result.score * 10}%` }}
                  />
                </div>
              </div>

              {/* Warnings */}
              {result.warnings.length > 0 && (
                <div>
                  <p className="font-medium mb-2">Warnings</p>
                  {result.warnings.map((w, i) => (
                    <div
                      key={i}
                      className="bg-yellow-100 text-yellow-700 p-2 rounded mb-2"
                    >
                      ⚠ {w}
                    </div>
                  ))}
                </div>
              )}

              {/* Recommendations */}
              <div className="mt-4">
                <p className="font-medium mb-2">Recommendations</p>
                <div className="bg-teal-100 p-2 rounded">
                  ✔ Monitor patient closely
                </div>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}