"use client";

import { useData } from "../context/DataContext";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
    BarChart,
    Bar,
} from "recharts";



export default function AnalyticsPage() {
    const { patients } = useData();
    const scans = patients.flatMap((patient: any) => patient.scans ?? []);
    const chartData = scans.reduce((acc: any, curr: any) => {
        const existing = acc.find((d: any) => d.name === curr.day);

        if (existing) {
            existing.scans += 1;
            existing.anomalies += curr.anomalies;
        } else {
            acc.push({
                name: curr.day,
                scans: 1,
                anomalies: curr.anomalies,
            });
        }

        return acc;
    }, []);
    return (
        <div className="space-y-10 animate-fadeIn">

            <h1 className="pace-y-10 text-gray-900">Analytics Overview</h1>

            {/* LINE CHART */}
            <div className="bg-white p-6 rounded-2xl shadow-lg text-gray-900">
                <h2 className="font-semibold mb-4">Weekly Scans Trend</h2>

                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="scans" strokeWidth={3} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* BAR CHART */}
            <div className="bg-white p-6 rounded-2xl shadow-lg text-gray-900">
                <h2 className="font-semibold mb-4">Anomalies Detected</h2>

                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="anomalies" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
}