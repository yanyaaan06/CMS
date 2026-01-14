'use client';

import { useState } from 'react';
import { ChevronRight, ChevronLeft, AlertTriangle, CheckCircle2 } from 'lucide-react';

type RegistrationLifecycle = 'draft' | 'submitted' | 'approved' | 'active';

interface FormData {
  // Basic Demographics
  firstName: string;
  lastName: string;
  middleName: string;
  dateOfBirth: string;
  gender: string;
  bloodType: string;
  knownAllergies: string[];
  newAllergy: string;
  
  // Contact/Locality
  email: string;
  phone: string;
  alternatePhone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  
  // Emergency/Next of Kin
  emergencyContactName: string;
  emergencyContactRelationship: string;
  emergencyContactPhone: string;
  emergencyContactEmail: string;
  nextOfKinName: string;
  nextOfKinRelationship: string;
  nextOfKinPhone: string;
  nextOfKinAddress: string;
}

const initialFormData: FormData = {
  firstName: '',
  lastName: '',
  middleName: '',
  dateOfBirth: '',
  gender: '',
  bloodType: '',
  knownAllergies: [],
  newAllergy: '',
  email: '',
  phone: '',
  alternatePhone: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  country: '',
  emergencyContactName: '',
  emergencyContactRelationship: '',
  emergencyContactPhone: '',
  emergencyContactEmail: '',
  nextOfKinName: '',
  nextOfKinRelationship: '',
  nextOfKinPhone: '',
  nextOfKinAddress: '',
};

const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];
const genders = ['Male', 'Female', 'Other', 'Prefer not to say'];
const relationships = ['Spouse', 'Parent', 'Child', 'Sibling', 'Friend', 'Other'];

export default function PatientRegistrationWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [lifecycle, setLifecycle] = useState<RegistrationLifecycle>('draft');

  const totalSteps = 3;

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (lifecycle !== 'draft') {
      setLifecycle('draft');
    }
  };

  const handleAddAllergy = () => {
    if (formData.newAllergy.trim()) {
      setFormData(prev => ({
        ...prev,
        knownAllergies: [...prev.knownAllergies, prev.newAllergy.trim()],
        newAllergy: '',
      }));
      setLifecycle('draft');
    }
  };

  const handleRemoveAllergy = (index: number) => {
    setFormData(prev => ({
      ...prev,
      knownAllergies: prev.knownAllergies.filter((_, i) => i !== index),
    }));
    setLifecycle('draft');
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Here you would typically send data to your backend
    console.log('Submitting form:', formData);
    setLifecycle('submitted');
    // In a real app, you'd wait for API response before setting to 'approved' or 'active'
  };

  const renderStepIndicator = () => {
    return (
      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step === currentStep
                  ? 'bg-[#10b981] text-white'
                  : step < currentStep
                  ? 'bg-[#10b981] text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              {step < currentStep ? '✓' : step}
            </div>
            {step < totalSteps && (
              <div
                className={`w-24 h-1 mx-2 ${
                  step < currentStep ? 'bg-[#10b981]' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderLifecycleBadge = () => {
    const lifecycleConfig = {
      draft: { label: 'Draft', color: 'bg-gray-500', icon: null },
      submitted: { label: 'Submitted', color: 'bg-yellow-500', icon: null },
      approved: { label: 'Approved', color: 'bg-blue-500', icon: CheckCircle2 },
      active: { label: 'Active', color: 'bg-[#10b981]', icon: CheckCircle2 },
    };

    const config = lifecycleConfig[lifecycle];
    const Icon = config.icon;

    return (
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#2c3e50]">Registration Status:</span>
          <span className={`${config.color} text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1`}>
            {Icon && <Icon className="w-4 h-4" />}
            {config.label}
          </span>
        </div>
      </div>
    );
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
        Basic Demographics
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            Middle Name
          </label>
          <input
            type="text"
            value={formData.middleName}
            onChange={(e) => handleInputChange('middleName', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            Date of Birth <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            Gender <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.gender}
            onChange={(e) => handleInputChange('gender', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          >
            <option value="">Select Gender</option>
            {genders.map(gender => (
              <option key={gender} value={gender}>{gender}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            Blood Type <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.bloodType}
            onChange={(e) => handleInputChange('bloodType', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          >
            <option value="">Select Blood Type</option>
            {bloodTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Known Allergies Section with High-Visibility Red UI */}
      <div className={`mt-6 p-4 rounded-lg border-2 ${
        formData.knownAllergies.length > 0 
          ? 'bg-red-50 border-red-500' 
          : 'bg-gray-50 border-gray-200'
      }`}>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className={`w-5 h-5 ${
            formData.knownAllergies.length > 0 ? 'text-red-600' : 'text-gray-400'
          }`} />
          <label className="block text-sm font-bold text-[#2c3e50]">
            Known Allergies
            {formData.knownAllergies.length > 0 && (
              <span className="ml-2 text-red-600 font-extrabold">⚠️ HIGH PRIORITY</span>
            )}
          </label>
        </div>
        
        {formData.knownAllergies.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {formData.knownAllergies.map((allergy, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold"
                >
                  {allergy}
                  <button
                    type="button"
                    onClick={() => handleRemoveAllergy(index)}
                    className="hover:bg-red-700 rounded-full p-0.5"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <input
            type="text"
            value={formData.newAllergy}
            onChange={(e) => handleInputChange('newAllergy', e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddAllergy()}
            placeholder="Enter allergy name"
            className={`flex-1 px-4 py-2 border-2 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent ${
              formData.knownAllergies.length > 0 
                ? 'border-red-300 bg-white' 
                : 'border-gray-300'
            }`}
          />
          <button
            type="button"
            onClick={handleAddAllergy}
            className="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Add Allergy
          </button>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
        Contact / Locality
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            Alternate Phone
          </label>
          <input
            type="tel"
            value={formData.alternatePhone}
            onChange={(e) => handleInputChange('alternatePhone', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            Address <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => handleInputChange('address', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            City <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            State/Province <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.state}
            onChange={(e) => handleInputChange('state', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            ZIP/Postal Code <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.zipCode}
            onChange={(e) => handleInputChange('zipCode', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2c3e50] mb-2">
            Country <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.country}
            onChange={(e) => handleInputChange('country', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            required
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#2c3e50] mb-6 uppercase tracking-wide">
        Emergency Contact / Next of Kin
      </h2>
      
      <div className="space-y-8">
        {/* Emergency Contact Section */}
        <div>
          <h3 className="text-xl font-semibold text-[#2c3e50] mb-4">Emergency Contact</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.emergencyContactName}
                onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Relationship <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.emergencyContactRelationship}
                onChange={(e) => handleInputChange('emergencyContactRelationship', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                required
              >
                <option value="">Select Relationship</option>
                {relationships.map(rel => (
                  <option key={rel} value={rel}>{rel}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={formData.emergencyContactPhone}
                onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={formData.emergencyContactEmail}
                onChange={(e) => handleInputChange('emergencyContactEmail', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Next of Kin Section */}
        <div>
          <h3 className="text-xl font-semibold text-[#2c3e50] mb-4">Next of Kin</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.nextOfKinName}
                onChange={(e) => handleInputChange('nextOfKinName', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Relationship <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.nextOfKinRelationship}
                onChange={(e) => handleInputChange('nextOfKinRelationship', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                required
              >
                <option value="">Select Relationship</option>
                {relationships.map(rel => (
                  <option key={rel} value={rel}>{rel}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={formData.nextOfKinPhone}
                onChange={(e) => handleInputChange('nextOfKinPhone', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#2c3e50] mb-2">
                Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.nextOfKinAddress}
                onChange={(e) => handleInputChange('nextOfKinAddress', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
                required
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-sm p-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#2c3e50] mb-2 uppercase tracking-wide">
          Electronic Patient Registration
        </h1>
        <p className="text-gray-600">Complete all sections to register a new patient</p>
      </div>

      {renderLifecycleBadge()}
      {renderStepIndicator()}

      <div className="min-h-[400px]">
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
      </div>

      <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
            currentStep === 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-gray-200 text-[#2c3e50] hover:bg-gray-300'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>

        {currentStep < totalSteps ? (
          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-3 bg-[#10b981] text-white rounded-lg font-semibold hover:bg-[#0ea271] transition-colors"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-3 bg-[#10b981] text-white rounded-lg font-semibold hover:bg-[#0ea271] transition-colors"
          >
            <CheckCircle2 className="w-5 h-5" />
            Submit Registration
          </button>
        )}
      </div>
    </div>
  );
}
