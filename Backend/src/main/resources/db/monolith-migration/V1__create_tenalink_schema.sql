CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    fayda_id VARCHAR(255) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_user_role ON users (role);

CREATE TABLE patients (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE,
    fayda_id VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    date_of_birth VARCHAR(255),
    gender VARCHAR(255),
    contact_phone VARCHAR(255),
    blood_type VARCHAR(10),
    allergies TEXT,
    chronic_conditions TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    id_document_data BYTEA,
    id_document_name VARCHAR(255),
    id_document_uploaded_at TIMESTAMP
);

CREATE TABLE doctors (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE,
    full_name VARCHAR(255) NOT NULL,
    specialization VARCHAR(255) NOT NULL,
    contact_phone VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE hospitals (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    specialty VARCHAR(255),
    wait_time INTEGER,
    address VARCHAR(255),
    contact VARCHAR(255),
    icu_available BOOLEAN NOT NULL DEFAULT FALSE,
    lab_available BOOLEAN NOT NULL DEFAULT FALSE,
    pharmacy_available BOOLEAN NOT NULL DEFAULT FALSE,
    radiology_available BOOLEAN NOT NULL DEFAULT FALSE,
    ambulance_access BOOLEAN NOT NULL DEFAULT FALSE,
    glucose_available BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_hospital_specialty ON hospitals (specialty);

CREATE TABLE medical_events (
    id UUID PRIMARY KEY,
    patient_id UUID NOT NULL,
    hospital_id UUID,
    author_id UUID NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL,
    event_type VARCHAR(255) NOT NULL,
    event_data TEXT NOT NULL
);
CREATE INDEX idx_medical_events_patient_timestamp ON medical_events (patient_id, timestamp DESC);

CREATE TABLE prescriptions (
    id UUID PRIMARY KEY,
    patient_id UUID NOT NULL,
    doctor_id UUID NOT NULL,
    medication VARCHAR(255) NOT NULL,
    dosage VARCHAR(255) NOT NULL,
    prescribed_at TIMESTAMPTZ NOT NULL,
    status VARCHAR(255) NOT NULL
);
CREATE INDEX idx_prescriptions_patient_time ON prescriptions (patient_id, prescribed_at DESC);
CREATE INDEX idx_prescriptions_doctor_time ON prescriptions (doctor_id, prescribed_at DESC);

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY,
    admin_id UUID NOT NULL,
    action VARCHAR(255) NOT NULL,
    target_resource VARCHAR(255) NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL,
    actor_name VARCHAR(255),
    role VARCHAR(255)
);
CREATE INDEX idx_audit_timestamp ON audit_logs (timestamp);

CREATE TABLE system_config (
    id VARCHAR(255) PRIMARY KEY,
    config_key VARCHAR(255) NOT NULL UNIQUE,
    config_value TEXT NOT NULL,
    description VARCHAR(255),
    updated_at TIMESTAMPTZ NOT NULL
);
