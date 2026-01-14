'use client';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Sample data for Wait Time vs Consultation Time
const performanceTrendsData = [
  { month: 'Jan', waitTime: 15, consultationTime: 25 },
  { month: 'Feb', waitTime: 18, consultationTime: 28 },
  { month: 'Mar', waitTime: 12, consultationTime: 22 },
  { month: 'Apr', waitTime: 20, consultationTime: 30 },
  { month: 'May', waitTime: 16, consultationTime: 26 },
  { month: 'Jun', waitTime: 14, consultationTime: 24 },
  { month: 'Jul', waitTime: 17, consultationTime: 27 },
  { month: 'Aug', waitTime: 13, consultationTime: 23 },
  { month: 'Sep', waitTime: 19, consultationTime: 29 },
  { month: 'Oct', waitTime: 15, consultationTime: 25 },
  { month: 'Nov', waitTime: 16, consultationTime: 26 },
  { month: 'Dec', waitTime: 14, consultationTime: 24 },
];

// Sample data for Clinic Performance Analytics
const analyticsData = [
  { category: 'Patient Satisfaction', value: 92 },
  { category: 'Appointment Efficiency', value: 85 },
  { category: 'Staff Performance', value: 88 },
  { category: 'Resource Utilization', value: 78 },
  { category: 'Revenue Growth', value: 95 },
  { category: 'Quality Metrics', value: 90 },
];

export default function ClinicPerformanceCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Clinic Performance Trends - Line Chart */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
          Clinic Performance Trends
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceTrendsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="month" 
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#6b7280"
              label={{ value: 'Time (minutes)', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px'
              }}
            />
            <Legend 
              wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }}
            />
            <Line 
              type="monotone" 
              dataKey="waitTime" 
              stroke="#ef4444" 
              strokeWidth={2}
              name="Wait Time"
              dot={{ fill: '#ef4444', r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="consultationTime" 
              stroke="#10b981" 
              strokeWidth={2}
              name="Consultation Time"
              dot={{ fill: '#10b981', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-4 text-sm text-gray-600">
          <p className="font-semibold text-[#2c3e50] mb-2">Key Metrics:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Average Wait Time: 15.5 minutes</li>
            <li>Average Consultation Time: 25.8 minutes</li>
            <li>Efficiency Ratio: 1.66x</li>
          </ul>
        </div>
      </div>

      {/* Clinic Performance Analytics - Bar Chart */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
          Clinic Performance Analytics
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analyticsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="category" 
              stroke="#6b7280"
              angle={-45}
              textAnchor="end"
              height={100}
              style={{ fontSize: '11px' }}
            />
            <YAxis 
              stroke="#6b7280"
              domain={[0, 100]}
              label={{ value: 'Score (%)', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px'
              }}
            />
            <Bar 
              dataKey="value" 
              fill="#10b981"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 text-sm text-gray-600">
          <p className="font-semibold text-[#2c3e50] mb-2">Overall Performance:</p>
          <p className="text-lg font-bold text-[#10b981]">88.0%</p>
        </div>
      </div>
    </div>
  );
}
