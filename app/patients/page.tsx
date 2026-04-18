"use client";

import { useData } from "../context/DataContext";
import Link from "next/link";
export default function PatientsPage() {
    const { patients } = useData();
    return (
        <div className="space-y-8 text-gray-900">

            {/* PAGE TITLE */}
            <div>
                <h1 className="text-3xl font-bold">Patients</h1>
                <p className="text-gray-600">Manage and view patient records</p>
            </div>

            {/* TABLE */}
            <div className="bg-white p-6 rounded-2xl shadow">

                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b text-gray-600 text-sm">
                            <th className="py-2">Patient ID</th>
                            <th>Age</th>
                            <th>Sex</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {patients.map((p: any, i: number) => (
                            <tr key={i}>

                                <td>
                                    <Link href={`/patients/${p.id}`}>
                                        {p.id}
                                    </Link>
                                </td>

                                <td>{p.age}</td>
                                <td>{p.sex}</td>

                                <td>
                                    {p.scans.some((s: any) => s.anomalies > 0)
                                        ? "Anomaly"
                                        : "Normal"}
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>

        </div>
    );
}