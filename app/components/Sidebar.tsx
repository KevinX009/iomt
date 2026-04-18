"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, Activity, AlertTriangle, Settings } from "lucide-react";

export default function Sidebar() {
    const pathname = usePathname();

    const linkClass = (path: string) =>
        `flex items-center gap-2 p-2 rounded-lg transition-all duration-300 ease-in-out ${pathname === path
            ? "bg-black text-white scale-[1.02]"
            : "text-gray-700 hover:bg-gray-200 hover:scale-[1.02]"

        }`;

    return (
        <div className="w-64 h-screen bg-white border-r p-5 space-y-3">

            <Link href="/dashboard" className={linkClass("/")}>
                <Home size={18} />
                Dashboard
            </Link>

            <Link href="/patients" className={linkClass("/patients")}>
                <Users size={18} />
                Patients
            </Link>

            <Link href="/analytics" className={linkClass("/analytics")}>
                <Activity size={18} />
                Analytics
            </Link>

            <Link href="/anomalies" className={linkClass("/anomalies")}>
                <AlertTriangle size={18} />
                Anomalies
            </Link>

            <Link href="/settings" className={linkClass("/settings")}>
                <Settings size={18} />
                Settings
            </Link>

        </div>
    );
}