'use client';

import { useAppointments, AppointmentStatus } from '@/contexts/AppointmentsContext';
import { Clock, UserCheck, Stethoscope, CheckCircle2, AlertTriangle } from 'lucide-react';

interface StatusConfig {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  borderColor: string;
}

const statusConfigs: Record<AppointmentStatus, StatusConfig> = {
  waiting: {
    label: 'Waiting',
    icon: Clock,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-300',
  },
  'with-nurse': {
    label: 'With Nurse',
    icon: UserCheck,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
  },
  'with-doctor': {
    label: 'With Doctor',
    icon: Stethoscope,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-300',
  },
  completed: {
    label: 'Completed',
    icon: CheckCircle2,
    color: 'text-[#10b981]',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-300',
  },
};

export default function LiveStatusTracking() {
  const { appointments, getAppointmentsByStatus } = useAppointments();

  const statuses: AppointmentStatus[] = ['waiting', 'with-nurse', 'with-doctor', 'completed'];

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
        Live Status Tracking
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statuses.map((status) => {
          const config = statusConfigs[status];
          const Icon = config.icon;
          const appointmentsInStatus = getAppointmentsByStatus(status);
          const count = appointmentsInStatus.length;

          return (
            <div
              key={status}
              className={`${config.bgColor} ${config.borderColor} border-2 rounded-lg p-6 transition-all hover:shadow-md`}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className={`w-8 h-8 ${config.color}`} />
                <span className={`text-3xl font-bold ${config.color}`}>{count}</span>
              </div>
              <h3 className={`text-lg font-semibold ${config.color} uppercase tracking-wide`}>
                {config.label}
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                {count === 1 ? 'patient' : 'patients'} in queue
              </p>
            </div>
          );
        })}
      </div>

      {/* Status Flow Visualization */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-[#2c3e50] mb-4">Status Flow</h3>
        <div className="flex items-center justify-between">
          {statuses.map((status, index) => {
            const config = statusConfigs[status];
            const Icon = config.icon;
            return (
              <div key={status} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div className={`${config.bgColor} ${config.borderColor} border-2 rounded-full p-3 mb-2`}>
                    <Icon className={`w-6 h-6 ${config.color}`} />
                  </div>
                  <span className={`text-xs font-medium ${config.color}`}>
                    {config.label}
                  </span>
                </div>
                {index < statuses.length - 1 && (
                  <div className="flex-1 h-0.5 bg-gray-300 mx-2">
                    <div className="h-full bg-[#10b981] w-0 transition-all duration-300"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
