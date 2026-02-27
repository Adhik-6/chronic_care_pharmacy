import { Prescription, DashboardStats, Patient } from '@/types';
import api from './api';

// ── MOCK DATA ─────────────────────────────────────────────────────────────────
const MOCK_PRESCRIPTIONS: Prescription[] = [
    {
        _id: 'rx-001',
        patientUniqueId: 'PAT-1001',
        patientName: 'Rajesh Kumar',
        doctorName: 'Dr. Priya Sharma',
        medicines: [
            { name: 'Metformin 500mg', dosage: '500mg', frequency: 'Twice daily', duration: '30 days' },
            { name: 'Atorvastatin', dosage: '10mg', frequency: 'Once at night', duration: '30 days' },
        ],
        status: 'PENDING',
        notes: 'Take after meals',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
        _id: 'rx-002',
        patientUniqueId: 'PAT-1005',
        patientName: 'Meena Devi',
        doctorName: 'Dr. Arun Mehta',
        medicines: [
            { name: 'Amlodipine 5mg', dosage: '5mg', frequency: 'Once daily', duration: '15 days' },
            { name: 'Losartan 50mg', dosage: '50mg', frequency: 'Once daily', duration: '15 days' },
            { name: 'Aspirin 75mg', dosage: '75mg', frequency: 'Once daily', duration: '15 days' },
        ],
        status: 'PENDING',
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    },
    {
        _id: 'rx-003',
        patientUniqueId: 'PAT-1012',
        patientName: 'Suresh Patel',
        doctorName: 'Dr. Priya Sharma',
        medicines: [
            { name: 'Pantoprazole 40mg', dosage: '40mg', frequency: 'Once before breakfast', duration: '14 days' },
        ],
        status: 'PENDING',
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    },
    {
        _id: 'rx-004',
        patientUniqueId: 'PAT-1001',
        patientName: 'Rajesh Kumar',
        doctorName: 'Dr. Priya Sharma',
        medicines: [
            { name: 'Glimepiride 2mg', dosage: '2mg', frequency: 'Once before breakfast', duration: '30 days' },
        ],
        status: 'DISPENSED',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        _id: 'rx-005',
        patientUniqueId: 'PAT-1005',
        patientName: 'Meena Devi',
        doctorName: 'Dr. Arun Mehta',
        medicines: [
            { name: 'Metoprolol 25mg', dosage: '25mg', frequency: 'Twice daily', duration: '30 days' },
        ],
        status: 'DISPENSED',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
];

let mockPrescriptions = [...MOCK_PRESCRIPTIONS];
// ─────────────────────────────────────────────────────────────────────────────

export const pharmacyService = {
    async getDashboardStats(): Promise<DashboardStats> {
        // Mock implementation
        await new Promise((r) => setTimeout(r, 600));
        const pending = mockPrescriptions.filter((p) => p.status === 'PENDING').length;
        const today = new Date().toDateString();
        const dispensedToday = mockPrescriptions.filter(
            (p) => p.status === 'DISPENSED' && new Date(p.updatedAt).toDateString() === today
        ).length;
        const patientsServed = new Set(
            mockPrescriptions.filter((p) => p.status === 'DISPENSED').map((p) => p.patientUniqueId)
        ).size;
        return { totalPending: pending, totalDispensedToday: dispensedToday, totalPatientsServed: patientsServed };

        // Real API: return (await api.get<DashboardStats>('/pharmacy/stats')).data;
    },

    async getPendingPrescriptions(): Promise<Prescription[]> {
        await new Promise((r) => setTimeout(r, 700));
        return mockPrescriptions.filter((p) => p.status === 'PENDING');
        // Real API: return (await api.get<Prescription[]>('/prescriptions?status=PENDING')).data;
    },

    async dispensePrescription(id: string): Promise<Prescription> {
        await new Promise((r) => setTimeout(r, 800));
        const idx = mockPrescriptions.findIndex((p) => p._id === id);
        if (idx === -1) throw new Error('Prescription not found');
        mockPrescriptions[idx] = {
            ...mockPrescriptions[idx],
            status: 'DISPENSED',
            updatedAt: new Date().toISOString(),
        };
        return mockPrescriptions[idx];
        // Real API: return (await api.patch<Prescription>(`/prescriptions/${id}/dispense`)).data;
    },

    async searchPatient(uid: string): Promise<{ patient: Patient | null; prescriptions: Prescription[] }> {
        await new Promise((r) => setTimeout(r, 600));
        const prescriptions = mockPrescriptions.filter(
            (p) => p.patientUniqueId.toLowerCase() === uid.toLowerCase()
        );
        if (prescriptions.length === 0) return { patient: null, prescriptions: [] };
        const patient: Patient = {
            _id: `patient-${uid}`,
            uniqueId: uid,
            name: prescriptions[0].patientName,
            age: 45,
            gender: 'Male',
            phone: '+91 98765 43210',
            prescriptions,
        };
        return { patient, prescriptions };
        // Real API: return (await api.get(`/patients/search?uid=${uid}`)).data;
    },
};
