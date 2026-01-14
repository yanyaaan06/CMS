'use client';

import { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Clock, Archive, Eye, RefreshCw } from 'lucide-react';

interface Approval {
  id: number;
  request_type: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Archived';
  requester_name: string;
  amount: number | null;
  description: string | null;
  created_at: string;
  approval_date: string | null;
}

export default function ExecutiveManagementDashboard() {
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'Pending' | 'Approved' | 'Rejected'>('all');

  // Fetch approvals from API
  const fetchApprovals = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/approvals');
      const result = await response.json();

      if (result.success) {
        setApprovals(result.data);
      } else {
        setError(result.error || 'Failed to fetch approvals');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch approvals');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovals();
  }, []);

  // Update approval status
  const handleApprove = async (id: number) => {
    try {
      const response = await fetch(`/api/approvals/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Approved', approved_by: 1 }),
      });

      const result = await response.json();
      if (result.success) {
        fetchApprovals();
      } else {
        alert('Failed to approve: ' + result.error);
      }
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const handleReject = async (id: number) => {
    try {
      const response = await fetch(`/api/approvals/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Rejected', approved_by: 1 }),
      });

      const result = await response.json();
      if (result.success) {
        fetchApprovals();
      } else {
        alert('Failed to reject: ' + result.error);
      }
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const handleArchive = async (id: number) => {
    if (!confirm('Are you sure you want to archive this request?')) return;

    try {
      const response = await fetch(`/api/approvals/${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();
      if (result.success) {
        fetchApprovals();
      } else {
        alert('Failed to archive: ' + result.error);
      }
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
        return <CheckCircle2 className="w-5 h-5 text-[#10b981]" />;
      case 'Rejected':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      Pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
      Approved: { label: 'Approved', color: 'bg-green-100 text-green-800' },
      Rejected: { label: 'Rejected', color: 'bg-red-100 text-red-800' },
      Archived: { label: 'Archived', color: 'bg-gray-100 text-gray-800' },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.Pending;

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const filteredApprovals = filter === 'all' 
    ? approvals 
    : approvals.filter(a => a.status === filter);

  // Desktop Table View
  const DesktopTable = () => (
    <div className="hidden md:block overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
              Request Type
            </th>
            <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
              Requester
            </th>
            <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
              Amount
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
          {filteredApprovals.map((approval) => (
            <tr
              key={approval.id}
              className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <td className="py-4 px-4">
                <div className="font-semibold text-[#2c3e50]">{approval.request_type}</div>
                {approval.description && (
                  <div className="text-sm text-gray-600 mt-1">{approval.description}</div>
                )}
              </td>
              <td className="py-4 px-4 text-gray-700">{approval.requester_name}</td>
              <td className="py-4 px-4">
                {approval.amount ? (
                  <span className="font-semibold text-[#2c3e50]">
                    ${approval.amount.toFixed(2)}
                  </span>
                ) : (
                  <span className="text-gray-400">—</span>
                )}
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  {getStatusIcon(approval.status)}
                  {getStatusBadge(approval.status)}
                </div>
              </td>
              <td className="py-4 px-4 text-gray-600 text-sm">
                {formatDate(approval.created_at)}
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  {approval.status === 'Pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(approval.id)}
                        className="px-3 py-1 bg-[#10b981] text-white rounded-lg text-sm font-semibold hover:bg-[#0ea271] transition-colors flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(approval.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors flex items-center gap-1"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleArchive(approval.id)}
                    className="px-3 py-1 bg-gray-500 text-white rounded-lg text-sm font-semibold hover:bg-gray-600 transition-colors flex items-center gap-1"
                    title="Archive"
                  >
                    <Archive className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // Mobile Card View
  const MobileCardView = () => (
    <div className="md:hidden space-y-4">
      {filteredApprovals.map((approval) => (
        <div
          key={approval.id}
          className="bg-white border-2 border-gray-200 rounded-lg p-4 shadow-sm"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="font-bold text-[#2c3e50] text-lg mb-1">
                {approval.request_type}
              </h3>
              <p className="text-sm text-gray-600">{approval.requester_name}</p>
            </div>
            <div className="flex items-center gap-2">
              {getStatusIcon(approval.status)}
              {getStatusBadge(approval.status)}
            </div>
          </div>

          {approval.description && (
            <p className="text-sm text-gray-700 mb-3">{approval.description}</p>
          )}

          <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
            <div>
              <span className="text-gray-600">Amount:</span>
              <p className="font-semibold text-[#2c3e50]">
                {approval.amount ? `$${approval.amount.toFixed(2)}` : '—'}
              </p>
            </div>
            <div>
              <span className="text-gray-600">Date:</span>
              <p className="font-semibold text-[#2c3e50]">
                {formatDate(approval.created_at)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {approval.status === 'Pending' && (
              <>
                <button
                  onClick={() => handleApprove(approval.id)}
                  className="flex-1 px-4 py-2 bg-[#10b981] text-white rounded-lg font-semibold hover:bg-[#0ea271] transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Approve
                </button>
                <button
                  onClick={() => handleReject(approval.id)}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                >
                  <XCircle className="w-4 h-4" />
                  Reject
                </button>
              </>
            )}
            <button
              onClick={() => handleArchive(approval.id)}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors flex items-center gap-2"
            >
              <Archive className="w-4 h-4" />
              Archive
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#2c3e50] uppercase tracking-wide">
          Executive Management Dashboard
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchApprovals}
            disabled={loading}
            className="px-4 py-2 bg-[#2c3e50] text-white rounded-lg font-semibold hover:bg-[#1a252f] transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(['all', 'Pending', 'Approved', 'Rejected'] as const).map((filterOption) => (
          <button
            key={filterOption}
            onClick={() => setFilter(filterOption)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              filter === filterOption
                ? 'bg-[#10b981] text-white'
                : 'bg-gray-200 text-[#2c3e50] hover:bg-gray-300'
            }`}
          >
            {filterOption === 'all' ? 'All' : filterOption}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <RefreshCw className="w-8 h-8 text-[#10b981] animate-spin mx-auto mb-2" />
          <p className="text-gray-600">Loading approvals...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          <p className="font-semibold">Error:</p>
          <p>{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredApprovals.length === 0 && (
        <div className="text-center py-12">
          <Clock className="w-12 h-12 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">No approvals found</p>
        </div>
      )}

      {/* Desktop Table View */}
      {!loading && !error && filteredApprovals.length > 0 && <DesktopTable />}

      {/* Mobile Card View */}
      {!loading && !error && filteredApprovals.length > 0 && <MobileCardView />}
    </div>
  );
}
