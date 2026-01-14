import Link from 'next/link';
import { UserPlus } from 'lucide-react';
import SubHeader from '@/components/SubHeader';

export default function PatientsPage() {
  return (
    <>
      <SubHeader title="Patient Management" />
      <div className="p-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-[#2c3e50] uppercase tracking-wide">
              Patients
            </h1>
            <Link
              href="/patients/register"
              className="flex items-center gap-2 px-6 py-3 bg-[#10b981] text-white rounded-lg font-semibold hover:bg-[#0ea271] transition-colors"
            >
              <UserPlus className="w-5 h-5" />
              New Patient Registration
            </Link>
          </div>
          <p className="text-gray-700">Patient management content goes here...</p>
        </div>
      </div>
    </>
  );
}
