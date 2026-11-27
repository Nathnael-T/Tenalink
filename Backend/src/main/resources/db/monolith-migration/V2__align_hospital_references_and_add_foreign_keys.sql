-- Hospital IDs are strings in the hospital domain (for example h1 and h-<suffix>).
-- Keep the documented UUID aliases used by the legacy import data. Unknown UUIDs
-- are retained as text for later reconciliation; no source value is discarded.
ALTER TABLE medical_events
    ALTER COLUMN hospital_id TYPE VARCHAR(255)
    USING CASE hospital_id::text
        WHEN '60000001-0001-4001-8001-000000000001' THEN 'h1'
        WHEN '60000001-0001-4001-8001-000000000002' THEN 'h2'
        WHEN '60000001-0001-4001-8001-000000000003' THEN 'h3'
        WHEN '60000001-0001-4001-8001-000000000004' THEN 'h4'
        WHEN '60000001-0001-4001-8001-000000000005' THEN 'h5'
        ELSE hospital_id::text
    END;

-- NOT VALID preserves any pre-existing orphan records while enforcing these
-- relationships for new writes. Validate after legacy references are reconciled.
ALTER TABLE patients
    ADD CONSTRAINT fk_patients_user
    FOREIGN KEY (user_id) REFERENCES users (id) NOT VALID;

ALTER TABLE doctors
    ADD CONSTRAINT fk_doctors_user
    FOREIGN KEY (user_id) REFERENCES users (id) NOT VALID;

ALTER TABLE medical_events
    ADD CONSTRAINT fk_medical_events_patient
    FOREIGN KEY (patient_id) REFERENCES patients (id) NOT VALID,
    ADD CONSTRAINT fk_medical_events_hospital
    FOREIGN KEY (hospital_id) REFERENCES hospitals (id) NOT VALID,
    ADD CONSTRAINT fk_medical_events_author
    FOREIGN KEY (author_id) REFERENCES doctors (id) NOT VALID;

ALTER TABLE prescriptions
    ADD CONSTRAINT fk_prescriptions_patient
    FOREIGN KEY (patient_id) REFERENCES patients (id) NOT VALID,
    ADD CONSTRAINT fk_prescriptions_doctor
    FOREIGN KEY (doctor_id) REFERENCES doctors (id) NOT VALID;

ALTER TABLE audit_logs
    ADD CONSTRAINT fk_audit_logs_admin
    FOREIGN KEY (admin_id) REFERENCES users (id) NOT VALID;
