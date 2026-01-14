'use client';

import { CheckCircle2, XCircle, Clock, Eye } from 'lucide-react';

interface PendingTask {
  id: string;
  action: string;
  requestType: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}

const mockTasks: PendingTask[] = [
  {
    id: '1',
    action: 'Approve',
    requestType: 'Patient Registration',
    status: 'pending',
    date: '2024-01-15',
  },
  {
    id: '2',
    action: 'Review',
    requestType: 'Budget Allocation',
    status: 'pending',
    date: '2024-01-14',
  },
  {
    id: '3',
    action: 'Approve',
    requestType: 'Staff Hiring',
    status: 'pending',
    date: '2024-01-13',
  },
  {
    id: '4',
    action: 'Review',
    requestType: 'Equipment Purchase',
    status: 'pending',
    date: '2024-01-12',
  },
  {
    id: '5',
    action: 'Approve',
    requestType: 'Policy Update',
    status: 'pending',
    date: '2024-01-11',
  },
];

export default function PendingTasksTable() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="w-5 h-5 text-[#10b981]" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
      approved: { label: 'Approved', color: 'bg-green-100 text-green-800' },
      rejected: { label: 'Rejected', color: 'bg-red-100 text-red-800' },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
        Pending Tasks
      </h2>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                Action
              </th>
              <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                Request Type
              </th>
              <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                Status
              </th>
              <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                Date
              </th>
              <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {mockTasks.map((task) => (
              <tr key={task.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="py-4 px-4">
                  <button className="text-[#10b981] font-semibold hover:text-[#0ea271] transition-colors">
                    {task.action}
                  </button>
                </td>
                <td className="py-4 px-4 text-gray-700">{task.requestType}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(task.status)}
                    {getStatusBadge(task.status)}
                  </div>
                </td>
                <td className="py-4 px-4 text-gray-600">{task.date}</td>
                <td className="py-4 px-4">
                  <button className="flex items-center gap-1 text-[#2c3e50] hover:text-[#10b981] transition-colors">
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
