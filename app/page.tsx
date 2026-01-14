import SubHeader from '@/components/SubHeader';
import HeroSection from '@/components/HeroSection';
import ExecutiveManagementDashboard from '@/components/ExecutiveManagementDashboard';
import ClinicPerformanceCharts from '@/components/ClinicPerformanceCharts';

export default function Home() {
  return (
    <>
      <SubHeader title="Executive Management Approval" />
      <div className="p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Hero Section with Get Started */}
          <HeroSection />

          {/* Executive Management Dashboard with CRUD */}
          <ExecutiveManagementDashboard />

          {/* Clinic Performance Charts */}
          <ClinicPerformanceCharts />
        </div>
      </div>
    </>
  );
}
