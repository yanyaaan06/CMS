'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type AppointmentStatus = 'waiting' | 'with-nurse' | 'with-doctor' | 'completed';

export interface Appointment {
  id: string;
  patientName: string;
  patientId: string;
  appointmentTime: string;
  status: AppointmentStatus;
  priority: boolean; // Emergency flag
  reason: string;
  doctorName?: string;
  nurseName?: string;
}

interface AppointmentsContextType {
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  togglePriority: (id: string) => void;
  getAppointmentsToday: () => Appointment[];
  getAppointmentsByStatus: (status: AppointmentStatus) => Appointment[];
}

const AppointmentsContext = createContext<AppointmentsContextType | undefined>(undefined);

// Mock initial data
const initialAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'John Smith',
    patientId: 'P001',
    appointmentTime: '09:00',
    status: 'waiting',
    priority: true,
    reason: 'Emergency - Chest Pain',
  },
  {
    id: '2',
    patientName: 'Sarah Johnson',
    patientId: 'P002',
    appointmentTime: '09:15',
    status: 'with-nurse',
    priority: false,
    reason: 'Routine Checkup',
    nurseName: 'Nurse Mary',
  },
  {
    id: '3',
    patientName: 'Michael Brown',
    patientId: 'P003',
    appointmentTime: '09:30',
    status: 'with-doctor',
    priority: false,
    reason: 'Follow-up',
    doctorName: 'Dr. Williams',
  },
  {
    id: '4',
    patientName: 'Emily Davis',
    patientId: 'P004',
    appointmentTime: '09:45',
    status: 'waiting',
    priority: false,
    reason: 'General Consultation',
  },
  {
    id: '5',
    patientName: 'Robert Wilson',
    patientId: 'P005',
    appointmentTime: '10:00',
    status: 'completed',
    priority: false,
    reason: 'Vaccination',
  },
  {
    id: '6',
    patientName: 'Lisa Anderson',
    patientId: 'P006',
    appointmentTime: '10:15',
    status: 'waiting',
    priority: true,
    reason: 'Emergency - Allergic Reaction',
  },
];

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);

  const addAppointment = (appointment: Omit<Appointment, 'id'>) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: Date.now().toString(),
    };
    setAppointments(prev => [...prev, newAppointment]);
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments(prev =>
      prev.map(apt =>
        apt.id === id ? { ...apt, status } : apt
      )
    );
  };

  const togglePriority = (id: string) => {
    setAppointments(prev =>
      prev.map(apt =>
        apt.id === id ? { ...apt, priority: !apt.priority } : apt
      )
    );
  };

  const getAppointmentsToday = () => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(apt => {
      // In a real app, you'd check the actual date
      return true; // For now, return all appointments
    });
  };

  const getAppointmentsByStatus = (status: AppointmentStatus) => {
    return appointments.filter(apt => apt.status === status);
  };

  return (
    <AppointmentsContext.Provider
      value={{
        appointments,
        addAppointment,
        updateAppointmentStatus,
        togglePriority,
        getAppointmentsToday,
        getAppointmentsByStatus,
      }}
    >
      {children}
    </AppointmentsContext.Provider>
  );
}

export function useAppointments() {
  const context = useContext(AppointmentsContext);
  if (context === undefined) {
    throw new Error('useAppointments must be used within an AppointmentsProvider');
  }
  return context;
}
