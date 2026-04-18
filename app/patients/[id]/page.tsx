"use client";

import { useParams } from "next/navigation";
import { useData } from "../../context/DataContext";

export default function PatientDetail() {
    const params = useParams();
    const id = Array.isArray(params.id) ? params.id[0] : params.id;
    const { patients } = useData();

    // find the patient
    const patient = patients.find(
        (p: any) => p.id.toLowerCase().trim() === p.id.toLowerCase().trim()
    );

    // if not found
    if (!patient) {
        return <p className="text-red-500">Patient not found</p>;
    }

    return (
        <div className="space-y-8 text-gray-900">

            {/* TITLE */}
            <h1 className="text-3xl font-bold">
                Patient {patient.id}
            </h1>

            {/* INFO CARD */}
            <div className="bg-white p-6 rounded-2xl shadow">
                <p><strong>Age:</strong> {patient.age}</p>
                <p><strong>Sex:</strong> {patient.sex}</p>
            </div>

            {/* SCAN HISTORY */}
            <div className="bg-white p-6 rounded-2xl shadow">
                <h2 className="font-bold mb-4">Scan History</h2>

                {patient.scans.length === 0 ? (
                    <p>No scans yet</p>
                ) : (
                    <ul className="space-y-2">
                        {patient.scans.map((scan: any, i: number) => (
                            <li key={i} className="border p-3 rounded-lg">

                                <p>Day: {scan.day}</p>

                                <p>
                                    Status:{" "}
                                    {scan.anomalies > 0 ? (
                                        <span className="text-red-600">Anomaly</span>
                                    ) : (
                                        <span className="text-green-600">Normal</span>
                                    )}
                                </p>

                            </li>
                        ))}
                    </ul>
                )}
            </div>

        </div>
    );
}