"use client";

import { createContext, useContext, useState } from "react";

type Scan = {
    anomalies: number;
    day: string;
};

type Patient = {
    id: string;
    age: string;
    sex: string;
    scans: Scan[];
};

type PatientInput = {
    patientId: string;
    age: string;
    sex: string;
};

type DataContextType = {
    patients: Patient[];
    addScanToPatient: (patientData: PatientInput, scan: Scan) => void;
};

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
    const [patients, setPatients] = useState<Patient[]>([]);

    const addScanToPatient = (patientData: PatientInput, scan: Scan) => {
        setPatients((prev: Patient[]) => {
            const existing = prev.find(p => p.id === patientData.patientId);

            if (existing) {
                // add scan to existing patient
                return prev.map(p =>
                    p.id === patientData.patientId
                        ? { ...p, scans: [...p.scans, scan] }
                        : p
                );
            } else {
                // create new patient
                return [
                    ...prev,
                    {
                        id: patientData.patientId,
                        age: patientData.age,
                        sex: patientData.sex,
                        scans: [scan],
                    },
                ];
            }
        });
    };

    return (
        <DataContext.Provider value={{ patients, addScanToPatient }}>
            {children}
        </DataContext.Provider>
    );
}

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error("useData must be used within DataProvider");
    }
    return context;
};