package com.tenalink.user.service;

import com.tenalink.user.dto.PatientDto;
import com.tenalink.user.entity.PatientEntity;
import com.tenalink.user.exception.PatientNotFoundException;
import com.tenalink.user.repository.PatientRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Path;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class PatientService {
    private final PatientRepository repo;

    public PatientService(PatientRepository repo) {
        this.repo = repo;
    }

    public PatientEntity upsert(UUID userId, PatientDto.UpsertRequest req, MultipartFile file) {
        PatientEntity patient = repo.findByUserId(userId)
                .or(() -> repo.findById(userId))
                .orElseThrow(() -> new PatientNotFoundException("Patient profile not found"));
        applyUpdates(patient, req);

        if (file != null && !file.isEmpty()) {
            try {
                patient.setIdDocumentData(file.getBytes());
                String filename = file.getOriginalFilename();
                patient.setIdDocumentName(filename == null ? "identity-document" : Path.of(filename).getFileName().toString());
                patient.setIdDocumentUploadedAt(LocalDateTime.now());
            } catch (IOException exception) {
                throw new IllegalArgumentException("Unable to read uploaded document", exception);
            }
        }
        return repo.save(patient);
    }

    public PatientEntity upsertFromJson(UUID userId, PatientDto.UpsertRequest req) {
        PatientEntity patient = repo.findByUserId(userId)
                .orElseThrow(() -> new PatientNotFoundException("Patient profile not found"));
        applyUpdates(patient, req);
        return repo.save(patient);
    }

    private void applyUpdates(PatientEntity patient, PatientDto.UpsertRequest req) {
        if (req == null) throw new IllegalArgumentException("Profile update is required");
        if (req.getFaydaId() != null) patient.setFaydaId(req.getFaydaId());
        if (req.getFullName() != null) patient.setFullName(req.getFullName());
        if (req.getDateOfBirth() != null) patient.setDateOfBirth(req.getDateOfBirth());
        if (req.getGender() != null) patient.setGender(req.getGender());
        if (req.getContactPhone() != null) patient.setContactPhone(req.getContactPhone());
        if (req.getBloodType() != null) patient.setBloodType(req.getBloodType());
        if (req.getAllergies() != null) patient.setAllergies(req.getAllergies());
        if (req.getChronicConditions() != null) patient.setChronicConditions(req.getChronicConditions());
    }

    public PatientEntity get(UUID id) {
        return repo.findById(id).orElseThrow(() -> new PatientNotFoundException("Patient not found"));
    }

    public PatientEntity getByUserId(UUID userId) {
        return repo.findByUserId(userId).orElseThrow(() -> new PatientNotFoundException("Patient not found"));
    }
}
