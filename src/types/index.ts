export interface User {
  id: string;
  name: string;
  email: string;
  role: 'PHARMACY' | 'DOCTOR' | 'ADMIN';
}

export interface AuthTokenPayload {
  id: string;
  name: string;
  email: string;
  role: 'PHARMACY' | 'DOCTOR' | 'ADMIN';
  iat: number;
  exp: number;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

export interface Prescription {
  _id: string;
  patientUniqueId: string;
  patientName: string;
  doctorName: string;
  medicines: Medicine[];
  status: 'PENDING' | 'DISPENSED' | 'CANCELLED';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Patient {
  _id: string;
  uniqueId: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  prescriptions: Prescription[];
}

export interface DashboardStats {
  totalPending: number;
  totalDispensedToday: number;
  totalPatientsServed: number;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}
