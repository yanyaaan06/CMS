'use client';

import { useState } from 'react';
import SubHeader from '@/components/SubHeader';
import { Search, FileText, Plus, Calendar, User, Stethoscope, Pill } from 'lucide-react';

interface MedicalRecord {
  id: string;
  patientName: string;
  patientId: string;
  date: string;
  doctorName: string;
  chiefComplaint: string;
  diagnosis: string;
  treatment: string;
  notes: string;
}

const mockRecords: MedicalRecord[] = [
  {
    id: '1',
    patientName: 'John Smith',
    patientId: 'P001',
    date: '2024-01-15',
    doctorName: 'Dr. Williams',
    chiefComplaint: 'Chest pain and shortness of breath',
    diagnosis: 'Hypertension, controlled',
    treatment: 'Prescribed ACE inhibitor, lifestyle modifications',
    notes: 'Patient advised to monitor blood pressure daily and follow up in 2 weeks.',
  },
  {
    id: '2',
    patientName: 'Sarah Johnson',
    patientId: 'P002',
    date: '2024-01-14',
    doctorName: 'Dr. Martinez',
    chiefComplaint: 'Annual checkup',
    diagnosis: 'Healthy, no abnormalities',
    treatment: 'Routine screening completed',
    notes: 'All vitals normal. Recommended annual flu vaccination.',
  },
];

export default function MedicalRecordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);

  const filteredRecords = mockRecords.filter(
    record =>
      record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <SubHeader title="Electronic Medical Records (EMR)" />
      <div className="p-8 space-y-6">
        {/* Search and Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-[#2c3e50] uppercase tracking-wide">
              Medical Records
            </h1>
            <button className="flex items-center gap-2 px-6 py-3 bg-[#10b981] text-white rounded-lg font-semibold hover:bg-[#0ea271] transition-colors">
              <Plus className="w-5 h-5" />
              New Record
            </button>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by patient name, ID, or diagnosis..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Records List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-[#2c3e50] mb-4 uppercase tracking-wide">
              Records List
            </h2>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {filteredRecords.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No records found</p>
              ) : (
                filteredRecords.map((record) => (
                  <div
                    key={record.id}
                    onClick={() => setSelectedRecord(record)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedRecord?.id === record.id
                        ? 'border-[#10b981] bg-green-50'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-[#2c3e50]">{record.patientName}</h3>
                        <p className="text-sm text-gray-600">{record.patientId}</p>
                      </div>
                      <FileText className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                      <Calendar className="w-3 h-3" />
                      {record.date}
                    </div>
                    <p className="text-sm text-gray-700 mt-2 line-clamp-2">
                      {record.chiefComplaint}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Record Details */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-8">
            {selectedRecord ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-[#2c3e50] uppercase tracking-wide">
                    Medical Record Details
                  </h2>
                  <button className="px-4 py-2 bg-[#10b981] text-white rounded-lg font-semibold hover:bg-[#0ea271] transition-colors">
                    Edit Record
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <User className="w-4 h-4" />
                      <span className="text-sm font-medium">Patient</span>
                    </div>
                    <p className="text-lg font-semibold text-[#2c3e50]">
                      {selectedRecord.patientName} ({selectedRecord.patientId})
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">Date</span>
                    </div>
                    <p className="text-lg font-semibold text-[#2c3e50]">
                      {selectedRecord.date}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Stethoscope className="w-4 h-4" />
                      <span className="text-sm font-medium">Doctor</span>
                    </div>
                    <p className="text-lg font-semibold text-[#2c3e50]">
                      {selectedRecord.doctorName}
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-bold text-[#2c3e50] mb-3 uppercase tracking-wide">
                    Chief Complaint
                  </h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                    {selectedRecord.chiefComplaint}
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-bold text-[#2c3e50] mb-3 uppercase tracking-wide">
                    Diagnosis
                  </h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                    {selectedRecord.diagnosis}
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-bold text-[#2c3e50] mb-3 uppercase tracking-wide flex items-center gap-2">
                    <Pill className="w-5 h-5" />
                    Treatment & Prescription
                  </h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                    {selectedRecord.treatment}
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-bold text-[#2c3e50] mb-3 uppercase tracking-wide">
                    Clinical Notes
                  </h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                    {selectedRecord.notes}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 py-20">
                <FileText className="w-16 h-16 mb-4" />
                <p className="text-lg">Select a medical record to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
