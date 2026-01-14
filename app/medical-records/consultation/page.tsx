'use client';

import { useState } from 'react';
import SubHeader from '@/components/SubHeader';
import { Save, FileText, Calendar, User, Stethoscope, Pill, AlertCircle } from 'lucide-react';

export default function ConsultationDocumentationPage() {
  const [formData, setFormData] = useState({
    patientId: '',
    patientName: '',
    consultationDate: new Date().toISOString().split('T')[0],
    doctorName: '',
    chiefComplaint: '',
    historyOfPresentIllness: '',
    physicalExamination: '',
    diagnosis: '',
    treatmentPlan: '',
    prescriptions: '',
    followUpDate: '',
    notes: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Submitting consultation:', formData);
    alert('Consultation documented successfully!');
  };

  return (
    <>
      <SubHeader title="Consultation & Treatment Documentation" />
      <div className="p-8">
        <div className="bg-white rounded-lg shadow-sm p-8 max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
            New Consultation
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Patient Information */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-bold text-[#2c3e50] mb-4 uppercase tracking-wide flex items-center gap-2">
                <User className="w-5 h-5" />
                Patient Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                    Patient ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.patientId}
                    onChange={(e) => handleInputChange('patientId', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                    Patient Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.patientName}
                    onChange={(e) => handleInputChange('patientName', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                    Consultation Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.consultationDate}
                    onChange={(e) => handleInputChange('consultationDate', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                    Attending Doctor <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.doctorName}
                    onChange={(e) => handleInputChange('doctorName', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Chief Complaint */}
            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Chief Complaint <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.chiefComplaint}
                onChange={(e) => handleInputChange('chiefComplaint', e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                placeholder="Patient's main reason for visit..."
                required
              />
            </div>

            {/* History of Present Illness */}
            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                History of Present Illness
              </label>
              <textarea
                value={formData.historyOfPresentIllness}
                onChange={(e) => handleInputChange('historyOfPresentIllness', e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                placeholder="Detailed history of the current illness..."
              />
            </div>

            {/* Physical Examination */}
            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Physical Examination Findings
              </label>
              <textarea
                value={formData.physicalExamination}
                onChange={(e) => handleInputChange('physicalExamination', e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                placeholder="Physical examination observations..."
              />
            </div>

            {/* Diagnosis */}
            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Diagnosis <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.diagnosis}
                onChange={(e) => handleInputChange('diagnosis', e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                placeholder="Primary and secondary diagnoses..."
                required
              />
            </div>

            {/* Treatment Plan */}
            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Treatment Plan
              </label>
              <textarea
                value={formData.treatmentPlan}
                onChange={(e) => handleInputChange('treatmentPlan', e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                placeholder="Detailed treatment plan and recommendations..."
              />
            </div>

            {/* Prescriptions */}
            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2 flex items-center gap-2">
                <Pill className="w-4 h-4" />
                Prescriptions
              </label>
              <textarea
                value={formData.prescriptions}
                onChange={(e) => handleInputChange('prescriptions', e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                placeholder="Medications, dosage, frequency, duration..."
              />
            </div>

            {/* Follow-up */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                  Follow-up Date
                </label>
                <input
                  type="date"
                  value={formData.followUpDate}
                  onChange={(e) => handleInputChange('followUpDate', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                />
              </div>
            </div>

            {/* Additional Notes */}
            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Additional Clinical Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                placeholder="Any additional notes or observations..."
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                className="px-6 py-3 bg-gray-200 text-[#2c3e50] rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Save as Draft
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-[#10b981] text-white rounded-lg font-semibold hover:bg-[#0ea271] transition-colors flex items-center gap-2"
              >
                <Save className="w-5 h-5" />
                Save Consultation
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
