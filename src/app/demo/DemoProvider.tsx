'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export type DemoScenarioId = 
    | 'aso-vencido' 
    | 'risco-novo' 
    | 'epi-mitigando' 
    | 'epi-falha' 
    | 'epi-correcao' 
    | 'exame-complementar' 
    | 'impacto-financeiro' 
    | 'riscos-futuros' 
    | 'auditoria' 
    | 'executivo'
    | 'live';

interface DemoContextType {
    activeScenario: DemoScenarioId | null;
    isSimulating: boolean;
    simulationClock: Date;
    companyId: string;
    scenarioMetadata: any;
    permissions: string[];
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [activeScenario, setActiveScenario] = useState<DemoScenarioId | null>(null);
    const [simulationClock, setSimulationClock] = useState(new Date());
    const [scenarioMetadata, setScenarioMetadata] = useState<any>({});

    useEffect(() => {
        // Map current path to scenario ID
        const scenarioId = pathname.split('/').pop() as DemoScenarioId;
        if (scenarioId && pathname.startsWith('/demo/')) {
            setActiveScenario(scenarioId);
            console.log(`📡 [DemoProvider] Active Scenario Updated: ${scenarioId}`);
            
            // In a real implementation, we would trigger the backend scenario sync here
            // fetch('/api/operational/scenarios', { method: 'POST', body: JSON.stringify({ act: scenarioId }) });
        }
    }, [pathname]);

    // Update simulation clock every second for "Live" feel
    useEffect(() => {
        const timer = setInterval(() => {
            setSimulationClock(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const value = {
        activeScenario,
        isSimulating: !!activeScenario,
        simulationClock,
        companyId: 'company-preview',
        scenarioMetadata,
        permissions: ['VIEW_EMPLOYEE', 'EXECUTE_ACTION', 'VIEW_FINANCIAL'],
    };

    return (
        <DemoContext.Provider value={value}>
            {children}
        </DemoContext.Provider>
    );
}

export const useDemo = () => {
    const context = useContext(DemoContext);
    if (context === undefined) {
        throw new Error('useDemo must be used within a DemoProvider');
    }
    return context;
};
