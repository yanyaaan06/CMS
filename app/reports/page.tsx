'use client';

import SubHeader from '@/components/SubHeader';
import { FileText, Download, Calendar, Users, TrendingUp, Activity } from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Sample data for reports
const patientStats = [
  { month: 'Jan', new: 45, returning: 120, total: 165 },
  { month: 'Feb', new: 52, returning: 135, total: 187 },
  { month: 'Mar', new: 48, returning: 142, total: 190 },
  { month: 'Apr', new: 61, returning: 158, total: 219 },
  { month: 'May', new: 55, returning: 165, total: 220 },
  { month: 'Jun', new: 58, returning: 172, total: 230 },
];

const appointmentTypes = [
  { name: 'General Consultation', value: 45 },
  { name: 'Follow-up', value: 30 },
  { name: 'Emergency', value: 15 },
  { name: 'Preventive Care', value: 10 },
];

const diagnosisData = [
  { diagnosis: 'Hypertension', count: 85 },
  { diagnosis: 'Diabetes', count: 62 },
  { diagnosis: 'Common Cold', count: 120 },
  { diagnosis: 'Respiratory Issues', count: 45 },
  { diagnosis: 'Other', count: 88 },
];

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function ReportsPage() {
  return (
    <>
      <SubHeader title="Standard Clinic Reports & Analytics" />
      <div className="p-8 space-y-6">
        {/* Report Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-[#10b981]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Total Patients</p>
                <p className="text-3xl font-bold text-[#2c3e50] mt-2">1,234</p>
                <p className="text-xs text-gray-500 mt-1">This month: +12%</p>
              </div>
              <Users className="w-8 h-8 text-[#10b981]" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Appointments</p>
                <p className="text-3xl font-bold text-[#2c3e50] mt-2">456</p>
                <p className="text-xs text-gray-500 mt-1">This month</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Revenue</p>
                <p className="text-3xl font-bold text-[#2c3e50] mt-2">$45,678</p>
                <p className="text-xs text-gray-500 mt-1">This month: +8%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-yellow-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Avg Wait Time</p>
                <p className="text-3xl font-bold text-[#2c3e50] mt-2">15 min</p>
                <p className="text-xs text-gray-500 mt-1">Improved 20%</p>
              </div>
              <Activity className="w-8 h-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Patient Statistics Chart */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#2c3e50] uppercase tracking-wide">
              Patient Statistics
            </h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#10b981] text-white rounded-lg font-semibold hover:bg-[#0ea271] transition-colors">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={patientStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Bar dataKey="new" fill="#10b981" name="New Patients" />
              <Bar dataKey="returning" fill="#3b82f6" name="Returning Patients" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Appointment Types Distribution */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
              Appointment Types Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={appointmentTypes}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {appointmentTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Top Diagnoses */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
              Top Diagnoses
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={diagnosisData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" />
                <YAxis dataKey="diagnosis" type="category" stroke="#6b7280" width={120} />
                <Tooltip />
                <Bar dataKey="count" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Standard Reports List */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
            Standard Reports
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Daily Patient Report',
              'Monthly Revenue Report',
              'Appointment Summary',
              'Medicine Dispensing Report',
              'Staff Performance Report',
              'Patient Demographics Report',
            ].map((report, index) => (
              <div
                key={index}
                className="border-2 border-gray-200 rounded-lg p-4 hover:border-[#10b981] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-6 h-6 text-[#10b981]" />
                    <div>
                      <h3 className="font-semibold text-[#2c3e50]">{report}</h3>
                      <p className="text-sm text-gray-500">Last updated: Today</p>
                    </div>
                  </div>
                  <Download className="w-5 h-5 text-gray-400 hover:text-[#10b981] transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
