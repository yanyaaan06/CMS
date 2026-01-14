'use client';

import { useAppointments, Appointment, AppointmentStatus } from '@/contexts/AppointmentsContext';
import { AlertTriangle, Clock, UserCheck, Stethoscope, CheckCircle2, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface StatusConfig {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
}

const statusConfigs: Record<AppointmentStatus, StatusConfig> = {
  waiting: {
    label: 'Waiting',
    icon: Clock,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
  },
  'with-nurse': {
    label: 'With Nurse',
    icon: UserCheck,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  'with-doctor': {
    label: 'With Doctor',
    icon: Stethoscope,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
  completed: {
    label: 'Completed',
    icon: CheckCircle2,
    color: 'text-[#10b981]',
    bgColor: 'bg-green-100',
  },
};

export default function QueueManagement() {
  const { appointments, updateAppointmentStatus, togglePriority } = useAppointments();
  const [selectedStatus, setSelectedStatus] = useState<AppointmentStatus | 'all'>('all');

  // Sort appointments: priority first, then by appointment time
  const sortedAppointments = [...appointments]
    .sort((a, b) => {
      // Priority cases first
      if (a.priority && !b.priority) return -1;
      if (!a.priority && b.priority) return 1;
      // Then by appointment time
      return a.appointmentTime.localeCompare(b.appointmentTime);
    })
    .filter(apt => selectedStatus === 'all' || apt.status === selectedStatus);

  const handleStatusChange = (appointmentId: string, newStatus: AppointmentStatus) => {
    updateAppointmentStatus(appointmentId, newStatus);
  };

  const getStatusOptions = (currentStatus: AppointmentStatus): AppointmentStatus[] => {
    const statusFlow: AppointmentStatus[] = ['waiting', 'with-nurse', 'with-doctor', 'completed'];
    const currentIndex = statusFlow.indexOf(currentStatus);
    
    // Can move forward in the flow or go back one step
    if (currentIndex === 0) return ['with-nurse'];
    if (currentIndex === statusFlow.length - 1) return []; // Completed can't change
    return [statusFlow[currentIndex - 1], statusFlow[currentIndex + 1]];
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#2c3e50] uppercase tracking-wide">
          Queue Management
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedStatus('all')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              selectedStatus === 'all'
                ? 'bg-[#10b981] text-white'
                : 'bg-gray-200 text-[#2c3e50] hover:bg-gray-300'
            }`}
          >
            All
          </button>
          {Object.entries(statusConfigs).map(([status, config]) => {
            const Icon = config.icon;
            return (
              <button
                key={status}
                onClick={() => setSelectedStatus(status as AppointmentStatus)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2 ${
                  selectedStatus === status
                    ? `${config.bgColor} ${config.color}`
                    : 'bg-gray-200 text-[#2c3e50] hover:bg-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {config.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        {sortedAppointments.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No appointments found for the selected status.
          </div>
        ) : (
          sortedAppointments.map((appointment) => {
            const config = statusConfigs[appointment.status];
            const Icon = config.icon;
            const statusOptions = getStatusOptions(appointment.status);

            return (
              <div
                key={appointment.id}
                className={`border-2 rounded-lg p-4 transition-all ${
                  appointment.priority
                    ? 'border-red-500 bg-red-50 shadow-lg'
                    : 'border-gray-200 bg-white hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {appointment.priority && (
                        <div className="flex items-center gap-1 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                          <AlertTriangle className="w-4 h-4" />
                          EMERGENCY
                        </div>
                      )}
                      <h3 className="text-lg font-bold text-[#2c3e50]">
                        {appointment.patientName}
                      </h3>
                      <span className="text-sm text-gray-500">({appointment.patientId})</span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3 text-sm">
                      <div>
                        <span className="text-gray-600">Time:</span>
                        <p className="font-semibold text-[#2c3e50]">{appointment.appointmentTime}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Reason:</span>
                        <p className="font-semibold text-[#2c3e50]">{appointment.reason}</p>
                      </div>
                      {appointment.nurseName && (
                        <div>
                          <span className="text-gray-600">Nurse:</span>
                          <p className="font-semibold text-[#2c3e50]">{appointment.nurseName}</p>
                        </div>
                      )}
                      {appointment.doctorName && (
                        <div>
                          <span className="text-gray-600">Doctor:</span>
                          <p className="font-semibold text-[#2c3e50]">{appointment.doctorName}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3 ml-4">
                    <div className={`${config.bgColor} ${config.color} px-3 py-2 rounded-lg flex items-center gap-2`}>
                      <Icon className="w-4 h-4" />
                      <span className="font-semibold text-sm">{config.label}</span>
                    </div>

                    {statusOptions.length > 0 && (
                      <div className="flex flex-col gap-2">
                        {statusOptions.map((option) => {
                          const optionConfig = statusConfigs[option];
                          const OptionIcon = optionConfig.icon;
                          return (
                            <button
                              key={option}
                              onClick={() => handleStatusChange(appointment.id, option)}
                              className={`${optionConfig.bgColor} ${optionConfig.color} px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 hover:opacity-80 transition-opacity`}
                            >
                              <OptionIcon className="w-4 h-4" />
                              Move to {optionConfig.label}
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <button
                      onClick={() => togglePriority(appointment.id)}
                      className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                        appointment.priority
                          ? 'bg-red-600 text-white hover:bg-red-700'
                          : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                      }`}
                    >
                      {appointment.priority ? 'Remove Priority' : 'Set Priority'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
