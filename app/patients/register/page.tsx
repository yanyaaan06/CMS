import SubHeader from '@/components/SubHeader';
import PatientRegistrationWizard from '@/components/PatientRegistrationWizard';

export default function PatientRegisterPage() {
  return (
    <>
      <SubHeader title="Electronic Patient Registration" />
      <div className="p-8">
        <PatientRegistrationWizard />
      </div>
    </>
  );
}
