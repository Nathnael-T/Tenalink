package com.tenalink.admin.service;
import com.tenalink.admin.dto.AuditLogDto;
import com.tenalink.admin.entity.AuditLogEntity;
import com.tenalink.admin.repository.AuditLogRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.security.core.Authentication;
import java.util.List;
import java.util.UUID;

@Service
public class AuditLogService {
    private final AuditLogRepository repo;
    public AuditLogService(AuditLogRepository repo) { this.repo = repo; }

    public AuditLogEntity create(AuditLogDto.CreateRequest req, Authentication authentication) {
        if (req == null || authentication == null || authentication.getName() == null) {
            throw new IllegalArgumentException("An authenticated actor and audit event are required");
        }
        AuditLogEntity a = new AuditLogEntity();
        a.setAdminId(UUID.fromString(authentication.getName()));
        a.setAction(req.getAction());
        a.setTargetResource(req.getTargetResource());
        a.setActorName(authentication.getName());
        a.setRole(authentication.getAuthorities().stream()
                .map(authority -> authority.getAuthority())
                .sorted()
                .findFirst()
                .orElse("ROLE_UNKNOWN"));
        return repo.save(a);
    }

    public List<AuditLogEntity> getByAdmin(UUID adminId) {
        return repo.findByAdminIdOrderByTimestampDesc(adminId);
    }

    public List<AuditLogEntity> getAll() {
        return repo.findAllByOrderByTimestampDesc();
    }

    public Page<AuditLogEntity> getAllPaginated(Pageable pageable) {
        return repo.findAllByOrderByTimestampDesc(pageable);
    }
}
