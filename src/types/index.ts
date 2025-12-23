export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  bloodType: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  medicalHistory: string[];
  allergies: string[];
  conditions: string[];
  avatar: string;
  lastVisit: Date;
}

export interface VitalSigns {
  id: string;
  patientId: string;
  timestamp: Date;
  heartRate: number;
  bloodPressure: {
    systolic: number;
    diastolic: number;
  };
  temperature: number;
  oxygenSaturation: number;
  respiratoryRate: number;
  glucose: number;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: Date;
  endDate: Date;
  instructions: string;
  status: 'active' | 'completed' | 'missed';
  reminders: boolean;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: Date;
  duration: number;
  type: 'consultation' | 'follow-up' | 'emergency' | 'routine';
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  notes: string;
  videoLink?: string;
}

export interface HealthMetric {
  id: string;
  patientId: string;
  metric: 'heartRate' | 'bloodPressure' | 'glucose' | 'weight' | 'bmi';
  value: number;
  unit: string;
  timestamp: Date;
  trend: 'up' | 'down' | 'stable';
}