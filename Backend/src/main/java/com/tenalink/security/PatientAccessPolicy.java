package com.tenalink.security;

import com.tenalink.user.entity.PatientEntity;
import com.tenalink.user.repository.DoctorRepository;
import com.tenalink.user.repository.PatientRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import java.util.Optional;
import java.util.UUID;

@Component("patientAccess")
public class PatientAccessPolicy {
    private final PatientRepository patients;
    private final DoctorRepository doctors;

    public PatientAccessPolicy(PatientRepository patients, DoctorRepository doctors) {
        this.patients = patients;
        this.doctors = doctors;
    }

    public boolean ownsPatientReference(UUID reference, Authentication authentication) {
        if (reference == null || authentication == null || authentication.getName() == null) return false;
        Optional<PatientEntity> patient = patients.findById(reference);
        if (patient.isEmpty()) patient = patients.findByUserId(reference);
        return patient.map(value -> value.getUserId().toString().equals(authentication.getName())).orElse(false);
    }

    public boolean ownsPatientId(UUID patientId, Authentication authentication) {
        if (patientId == null || authentication == null || authentication.getName() == null) return false;
        return patients.findById(patientId)
                .map(patient -> patient.getUserId().toString().equals(authentication.getName()))
                .orElse(false);
    }

    public boolean ownsDoctorId(UUID doctorId, Authentication authentication) {
        if (doctorId == null || authentication == null || authentication.getName() == null) return false;
        return doctors.findById(doctorId)
                .map(doctor -> doctor.getUserId().toString().equals(authentication.getName()))
                .orElse(false);
    }

    /** No doctor-patient assignment or consent relationship exists in the current schema. */
    public boolean providerHasPatientAccess(UUID patientId, Authentication authentication) {
        return false;
    }
}
