"use client";

import { useState } from "react";
import { useData } from "../context/DataContext";


export default function Dashboard() {
  const [form, setForm] = useState({
    patientId: "",
    age: "",
    sex: "",
    temp: "",
    heartRate: "",
    spo2: "",
    glucose: "",
    skinTemp: "",
    respRate: "",
  });

  const [results, setResults] = useState<any>(null);
  const { addScanToPatient } = useData();
  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      patientId: "",
      age: "",
      sex: "",
      temp: "",
      heartRate: "",
      spo2: "",
      glucose: "",
      skinTemp: "",
      respRate: "",
    });

    setResults(null);
  };

  const runScan = () => {
    const anomalies: string[] = [];
    let normalCount = 0;


    const temp = parseFloat(form.temp);
    const heartRate = parseFloat(form.heartRate);
    const spo2 = parseFloat(form.spo2);
    const glucose = parseFloat(form.glucose);
    const skinTemp = parseFloat(form.skinTemp);
    const respRate = parseFloat(form.respRate);

    if (temp < 36.1 || temp > 37.2) anomalies.push("Abnormal Body Temperature");
    else normalCount++;

    if (heartRate < 60 || heartRate > 100) anomalies.push("Abnormal Heart Rate");
    else normalCount++;

    if (spo2 < 95) anomalies.push("Low Oxygen Level (SpO2)");
    else normalCount++;

    if (glucose < 70 || glucose > 140) anomalies.push("Abnormal Blood Glucose");
    else normalCount++;

    if (skinTemp < 32 || skinTemp > 35) anomalies.push("Abnormal Skin Temperature");
    else normalCount++;

    if (respRate < 12 || respRate > 20) anomalies.push("Abnormal Respiratory Rate");
    else normalCount++;

    setResults({
      total: 6,
      normal: normalCount,
      anomalies,
    });
    addScanToPatient(form, {
      anomalies: anomalies.length,
      day: new Date().toLocaleDateString("en-US", { weekday: "short" }),
    });
  };

  return (
    <div className="space-y-10 animate-fadeIn">

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-white/90 text-gray-900 p-4 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
          <p className="text-gray-500 text-sm">Total Patients</p>
          <h3 className="text-2xl font-bold">12</h3>
        </div>

        <div className="bg-white/90 text-gray-900 p-4 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
          <p className="text-gray-500 text-sm">Total Scans</p>
          <h3 className="text-2xl font-bold">48</h3>
        </div>

        <div className="bg-white/90 text-gray-900 p-4 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
          <p className="text-gray-500 text-sm">Active Anomalies</p>
          <h3 className="text-2xl font-bold text-red-500">3</h3>
        </div>

      </div>

      {/* DASHBOARD GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* PATIENT DATA */}
        <div className=" bg-white text-gray-900 border border-gray-200">
          <h2 className="font-bold mb-3">Patient Data</h2>

          <input
            name="patientId"
            value={form.patientId}
            onChange={handleChange}
            className="w-full mb-2 p-2 rounded-lg border"
            placeholder="Patient ID"
          />

          <input
            name="age"
            value={form.age}
            onChange={handleChange}
            className="w-full mb-2 p-2 rounded-lg border"
            placeholder="Age"
          />

          <input
            name="sex"
            value={form.sex}
            onChange={handleChange}
            className="w-full mb-2 p-2 rounded-lg border"
            placeholder="Sex"
          />
        </div>

        {/* BIOMETRICS */}
        <div className="bg-white text-gray-900 border border-gray-200">
          <h2 className="font-bold mb-3">Biometrics</h2>

          <input name="temp" onChange={handleChange} className="w-full mb-2 p-2 border rounded-lg" placeholder="Body Temp" />
          <input name="heartRate" onChange={handleChange} className="w-full mb-2 p-2 border rounded-lg" placeholder="Heart Rate" />
          <input name="spo2" onChange={handleChange} className="w-full mb-2 p-2 border rounded-lg" placeholder="SpO2" />
          <input name="glucose" onChange={handleChange} className="w-full mb-2 p-2 border rounded-lg" placeholder="Blood Glucose" />
          <input name="skinTemp" onChange={handleChange} className="w-full mb-2 p-2 border rounded-lg" placeholder="Skin Temp" />
          <input name="respRate" onChange={handleChange} className="w-full mb-2 p-2 border rounded-lg" placeholder="Resp Rate" />
        </div>

        {/* RESULTS */}
        <div className="bg-white text-gray-900 border border-gray-200">
          <h2 className="font-bold mb-3">Scan Results</h2>

          <button
            onClick={runScan}
            className="bg-black text-white px-4 py-2 rounded-md w-full transition-all duration-200 hover:scale-[1.02] active:scale-95"
          >
            Run Scan
          </button>

          <button
            onClick={resetForm}
            className="mt-2 bg-gray-300 px-4 py-2 rounded-md w-full transition-all duration-200 hover:scale-[1.02] active:scale-95"
          >
            Reset
          </button>

          <div className="mt-4 text-sm">
            {results ? (
              <div>
                <p>Total: {results.total}</p>
                <p>Normal: {results.normal}</p>

                <ul className="text-red-600 list-disc ml-5 mt-2">
                  {results.anomalies.map((a: string, i: number) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <p>No scan yet</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
