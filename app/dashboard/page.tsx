'use client';

import { useAppointments } from '@/contexts/AppointmentsContext';
import SubHeader from '@/components/SubHeader';
import { Calendar, Clock, UserCheck, Stethoscope, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function DashboardPage() {
  const { getAppointmentsToday, getAppointmentsByStatus } = useAppointments();
  
  const appointmentsToday = getAppointmentsToday();
  const waitingCount = getAppointmentsByStatus('waiting').length;
  const withNurseCount = getAppointmentsByStatus('with-nurse').length;
  const withDoctorCount = getAppointmentsByStatus('with-doctor').length;
  const completedCount = getAppointmentsByStatus('completed').length;
  const emergencyCount = appointmentsToday.filter(apt => apt.priority).length;

  return (
    <>
      <SubHeader title="Dashboard" />
      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Appointments Today Counter */}
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-[#10b981]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Appointments Today</p>
                <p className="text-3xl font-bold text-[#2c3e50] mt-2">{appointmentsToday.length}</p>
                <p className="text-xs text-gray-500 mt-1">Total scheduled appointments</p>
              </div>
              <div className="bg-[#10b981] bg-opacity-10 p-4 rounded-full">
                <Calendar className="w-8 h-8 text-[#10b981]" />
              </div>
            </div>
          </div>

          {/* Emergency Cases */}
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Emergency Cases</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{emergencyCount}</p>
                <p className="text-xs text-gray-500 mt-1">Require immediate attention</p>
              </div>
              <div className="bg-red-500 bg-opacity-10 p-4 rounded-full">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </div>
          </div>

          {/* Completed Today */}
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Completed Today</p>
                <p className="text-3xl font-bold text-[#10b981] mt-2">{completedCount}</p>
                <p className="text-xs text-gray-500 mt-1">Successfully completed</p>
              </div>
              <div className="bg-green-500 bg-opacity-10 p-4 rounded-full">
                <CheckCircle2 className="w-8 h-8 text-[#10b981]" />
              </div>
            </div>
          </div>
        </div>

        {/* Status Overview */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
            Current Status Overview
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-yellow-50 rounded-lg border-2 border-yellow-300">
              <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-yellow-600">{waitingCount}</p>
              <p className="text-sm text-gray-600 mt-1">Waiting</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg border-2 border-blue-300">
              <UserCheck className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-blue-600">{withNurseCount}</p>
              <p className="text-sm text-gray-600 mt-1">With Nurse</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg border-2 border-purple-300">
              <Stethoscope className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-purple-600">{withDoctorCount}</p>
              <p className="text-sm text-gray-600 mt-1">With Doctor</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg border-2 border-green-300">
              <CheckCircle2 className="w-8 h-8 text-[#10b981] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#10b981]">{completedCount}</p>
              <p className="text-sm text-gray-600 mt-1">Completed</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
