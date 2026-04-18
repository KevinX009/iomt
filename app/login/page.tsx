"use client";

import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();

    return (
        <div className="flex h-screen items-center justify-center bg-gray-100">
            <div className="w-80 bg-white p-6 rounded-xl shadow-md">
                <h1 className="text-2xl font-bold mb-6 text-center">
                    Login
                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full mb-3 p-2 border rounded"
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-4 p-2 border rounded"
                />

                <button
                    onClick={() => router.push("/dashboard")}
                    className="w-full bg-black text-white p-2 rounded hover:bg-gray-800"
                >
                    Login
                </button>
            </div>
        </div>
    );
}