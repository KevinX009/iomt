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

const DataContext = createContext<any>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
    const [patients, setPatients] = useState<Patient[]>([]);

    const addScanToPatient = (patientData: any, scan: Scan) => {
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

export const useData = () => useContext(DataContext);