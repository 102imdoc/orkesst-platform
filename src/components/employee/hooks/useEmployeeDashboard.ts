import { useDemo } from '@/app/demo/DemoProvider';

export function useEmployeeDashboard({ demoMode }: { demoMode?: boolean }) {
  if (demoMode) {
    const demo = useDemo();

    return {
      employee: {
        id: 'employee-demo-001',
        name: 'Carlos Prevenção',
        role: 'Operador de Máquina',
        status: demo.activeScenario === 'aso-vencido' || demo.activeScenario === 'epi-falha' ? 'INAPTO' : 'APTO',
        unit: 'Unidade Industrial Norte',
        ghe: 'GHE-PROD-01 (Ruído > 85dB)',
      },
      aso: {
        status: demo.activeScenario === 'aso-vencido' ? 'VENCIDO' : 'VIGENTE',
        expiresAt: '12/10/2025',
        lastAso: '12/10/2024',
      },
      epi: {
        pending: demo.activeScenario === 'epi-falha' || demo.activeScenario === 'epi-correcao',
      },
      permissions: demo.permissions,
      activeScenario: demo.activeScenario,
    };
  }

  // Real mode fallback (simplified)
  return {
    employee: {
      id: 'real-001',
      name: 'User Real',
      role: 'Consultant',
      status: 'APTO',
      unit: 'Headquarters',
      ghe: 'Administrative',
    },
    aso: { status: 'VIGENTE', expiresAt: '-', lastAso: '-' },
    epi: { pending: false },
    permissions: [],
    activeScenario: null,
  };
}
