import { useState, useEffect } from "react";

const API = "http://localhost:4000/api";

export default function Doctor() {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [ckd, setCkd] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    try {
      const [d, p, c] = await Promise.all([
        fetch(`${API}/doctors`).then((r) => r.json()),
        fetch(`${API}/patients`).then((r) => r.json()),
        fetch(`${API}/ckd`).then((r) => r.json()),
      ]);
      setDoctors(d);
      setPatients(p);
      setCkd(c);
    } catch {
      console.error("Backend not reachable");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    // Auto-refresh every 10 seconds so new Technician entries appear
    const interval = setInterval(fetchAll, 10000);
    return () => clearInterval(interval);
  }, []);

  const getStageColor = (stage) => {
    if (stage === 1) return "bg-green-500";
    if (stage === 2) return "bg-teal-500";
    if (stage === 3) return "bg-yellow-500";
    return "bg-red-500";
  };

  if (loading) return <div className="p-8 text-teal-600">Loading dashboard...</div>;

  return (
    <div className="min-h-screen bg-background p-8">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-3xl font-bold text-teal-600">⚕ Doctor's Dashboard</h1>
        <button onClick={fetchAll} className="text-sm text-teal-600 underline">
          🔄 Refresh
        </button>
      </div>
      <p className="text-gray-600 mb-6">View CKD stages, recommendations, and treatment plans</p>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="card flex justify-between items-center">
          <div><p>Total Doctors</p><h2 className="text-2xl font-bold">{doctors.length}</h2></div>
          <span className="text-teal-500">🩺</span>
        </div>
        <div className="card flex justify-between items-center">
          <div><p>Total Patients</p><h2 className="text-2xl font-bold">{patients.length}</h2></div>
          <span className="text-teal-500">👥</span>
        </div>
        <div className="card flex justify-between items-center">
          <div><p>Active Assessments</p><h2 className="text-2xl font-bold">{ckd.length}</h2></div>
          <span className="text-teal-500">📊</span>
        </div>
      </div>

      {/* DOCTORS TABLE */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold mb-2">Registered Nephrologists</h2>
        {doctors.length === 0 ? (
          <p className="text-gray-500 mt-4">No doctors registered yet.</p>
        ) : (
          <table className="w-full text-left mt-4">
            <thead>
              <tr className="text-gray-500 border-b">
                <th>Name</th><th>Specialization</th><th>Email</th><th>Phone</th><th>License</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((d, i) => (
                <tr key={i} className="border-b">
                  <td className="py-2">{d.name}</td>
                  <td>{d.specialization}</td>
                  <td>{d.email}</td>
                  <td>{d.phone}</td>
                  <td>{d.license}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* CKD TABLE */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-2">Patient CKD Stages & Recommendations</h2>
        {ckd.length === 0 ? (
          <p className="text-gray-500 mt-4">No assessments yet. Technician must enter patient data first.</p>
        ) : (
          <table className="w-full text-left mt-4">
            <thead>
              <tr className="text-gray-500 border-b">
                <th>Patient</th><th>MRN</th><th>Stage</th><th>eGFR</th>
                <th>Creatinine</th><th>BP</th><th>Dialysis</th><th>Date</th>
              </tr>
            </thead>
            <tbody>
              {ckd.map((c, i) => (
                <tr key={i} className="border-b">
                  <td className="py-2">{c.patient}</td>
                  <td>{c.mrn}</td>
                  <td>
                    <span className={`text-white px-2 py-1 rounded ${getStageColor(c.stage)}`}>
                      Stage {c.stage}
                    </span>
                  </td>
                  <td>{c.egfr}</td>
                  <td>{c.creatinine}</td>
                  <td>{c.bp}</td>
                  <td>{c.dialysis}</td>
                  <td>{c.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}