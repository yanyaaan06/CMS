import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

interface PatientPayload {
  firstName: string;
  lastName: string;
  middleName?: string;
  dateOfBirth: string;
  gender: string;
  bloodType: string;
  knownAllergies: string[];
  email?: string;
  phone: string;
  alternatePhone?: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  emergencyContactName: string;
  emergencyContactRelationship: string;
  emergencyContactPhone: string;
  emergencyContactEmail?: string;
  nextOfKinName: string;
  nextOfKinRelationship: string;
  nextOfKinPhone: string;
  nextOfKinAddress: string;
}

const requiredFields: Array<keyof PatientPayload> = [
  'firstName',
  'lastName',
  'dateOfBirth',
  'gender',
  'bloodType',
  'phone',
  'address',
  'city',
  'state',
  'zipCode',
  'country',
  'emergencyContactName',
  'emergencyContactRelationship',
  'emergencyContactPhone',
  'nextOfKinName',
  'nextOfKinRelationship',
  'nextOfKinPhone',
  'nextOfKinAddress',
];

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as PatientPayload;

    const missing = requiredFields.filter((field) => !payload[field]);
    if (missing.length) {
      return NextResponse.json(
        { success: false, error: `Missing required fields: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    const {
      firstName,
      lastName,
      middleName,
      dateOfBirth,
      gender,
      bloodType,
      knownAllergies,
      email,
      phone,
      alternatePhone,
      address,
      city,
      state,
      zipCode,
      country,
      emergencyContactName,
      emergencyContactRelationship,
      emergencyContactPhone,
      emergencyContactEmail,
      nextOfKinName,
      nextOfKinRelationship,
      nextOfKinPhone,
      nextOfKinAddress,
    } = payload;

    const patientId = `P${Date.now()}`;
    const fullName = [firstName, middleName, lastName].filter(Boolean).join(' ').trim();
    const allergies = (knownAllergies || []).join(', ');

    await pool.execute(
      `INSERT INTO patients (
        patient_id,
        full_name,
        middle_name,
        dob,
        gender,
        blood_type,
        allergies,
        email,
        phone,
        alternate_phone,
        address,
        city,
        state,
        zip_code,
        country,
        emergency_contact_name,
        emergency_contact_relationship,
        emergency_contact_phone,
        emergency_contact_email,
        next_of_kin_name,
        next_of_kin_relationship,
        next_of_kin_phone,
        next_of_kin_address,
        registration_status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        patientId,
        fullName,
        middleName || null,
        dateOfBirth,
        gender,
        bloodType,
        allergies || null,
        email || null,
        phone,
        alternatePhone || null,
        address,
        city,
        state,
        zipCode,
        country,
        emergencyContactName,
        emergencyContactRelationship,
        emergencyContactPhone,
        emergencyContactEmail || null,
        nextOfKinName,
        nextOfKinRelationship,
        nextOfKinPhone,
        nextOfKinAddress,
        'submitted',
      ]
    );

    return NextResponse.json({
      success: true,
      message: 'Patient registered successfully',
      patientId,
    });
  } catch (error: any) {
    console.error('Error inserting patient:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to register patient' },
      { status: 500 }
    );
  }
}
