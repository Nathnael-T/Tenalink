package com.tenalink.medicalrecords.service;

import com.tenalink.medicalrecords.dto.MedicalEventDto;
import com.tenalink.medicalrecords.entity.MedicalEventEntity;
import com.tenalink.medicalrecords.repository.MedicalEventRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class MedicalEventService {
    private static final Map<String, String> LEGACY_HOSPITAL_ID_ALIASES = Map.of(
            "60000001-0001-4001-8001-000000000001", "h1",
            "60000001-0001-4001-8001-000000000002", "h2",
            "60000001-0001-4001-8001-000000000003", "h3",
            "60000001-0001-4001-8001-000000000004", "h4",
            "60000001-0001-4001-8001-000000000005", "h5");

    private final MedicalEventRepository repo;
    private final MedicalEventMapper mapper;

    public MedicalEventService(MedicalEventRepository repo, MedicalEventMapper mapper) {
        this.repo = repo;
        this.mapper = mapper;
    }

    public MedicalEventDto.TimelineResponse create(MedicalEventDto.CreateRequest req) {
        MedicalEventEntity entity = new MedicalEventEntity();
        entity.setPatientId(req.getPatientId());
        String hospitalId = req.getHospitalId();
        entity.setHospitalId(hospitalId == null
                ? null
                : LEGACY_HOSPITAL_ID_ALIASES.getOrDefault(hospitalId, hospitalId));
        entity.setAuthorId(req.getAuthorId());
        entity.setTimestamp(req.getTimestamp());
        entity.setEventType(req.getEventType());
        entity.setEventData(req.getEventData());
        return mapper.toTimelineResponse(repo.save(entity));
    }

    public List<MedicalEventDto.TimelineResponse> getTimeline(UUID patientId) {
        return repo.findByPatientIdOrderByTimestampDesc(patientId).stream()
                .map(mapper::toTimelineResponse)
                .toList();
    }

    public List<MedicalEventDto.TimelineResponse> getDocuments(UUID patientId) {
        return repo.findByPatientIdAndEventTypeOrderByTimestampDesc(patientId, "DOCUMENT").stream()
                .map(mapper::toTimelineResponse)
                .toList();
    }
}
