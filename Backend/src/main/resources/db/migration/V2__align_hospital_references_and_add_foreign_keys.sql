-- Hospital IDs are strings in the hospital domain (for example h1 and h-<suffix>).
-- Keep the documented UUID aliases used by legacy imports. Other UUIDs remain
-- unchanged as text; they must resolve to an existing hospital before the
-- validated foreign key below can be created.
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

-- This migration is intended to run on the clean schema created by V1. Keep the
-- foreign keys validated so the first installation starts with full referential
-- integrity. Any legacy orphan records must be reconciled before this migration.
ALTER TABLE patients
    ADD CONSTRAINT fk_patients_user
    FOREIGN KEY (user_id) REFERENCES users (id);

ALTER TABLE doctors
    ADD CONSTRAINT fk_doctors_user
    FOREIGN KEY (user_id) REFERENCES users (id);

ALTER TABLE medical_events
    ADD CONSTRAINT fk_medical_events_patient
    FOREIGN KEY (patient_id) REFERENCES patients (id),
    ADD CONSTRAINT fk_medical_events_hospital
    FOREIGN KEY (hospital_id) REFERENCES hospitals (id),
    ADD CONSTRAINT fk_medical_events_author
    FOREIGN KEY (author_id) REFERENCES doctors (id);

ALTER TABLE prescriptions
    ADD CONSTRAINT fk_prescriptions_patient
    FOREIGN KEY (patient_id) REFERENCES patients (id),
    ADD CONSTRAINT fk_prescriptions_doctor
    FOREIGN KEY (doctor_id) REFERENCES doctors (id);

ALTER TABLE audit_logs
    ADD CONSTRAINT fk_audit_logs_admin
    FOREIGN KEY (admin_id) REFERENCES users (id);
