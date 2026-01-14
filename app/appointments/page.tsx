import SubHeader from '@/components/SubHeader';
import LiveStatusTracking from '@/components/LiveStatusTracking';
import QueueManagement from '@/components/QueueManagement';

export default function AppointmentsPage() {
  return (
    <>
      <SubHeader title="Appointment & Queue Management" />
      <div className="p-8 space-y-8">
        <LiveStatusTracking />
        <QueueManagement />
      </div>
    </>
  );
}
