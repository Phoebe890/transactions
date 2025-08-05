package com.example.service;

import com.example.model.Alert;
import com.example.repository.AlertRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AlertService {
    private final AlertRepository repo;

    public AlertService(AlertRepository repo) {
        this.repo = repo;
    }
    //method to save new alerts
    public Alert save(Alert alert) {
        return repo.save(alert);
    }

    public List<Alert> getOpenAlerts() {
        return repo.findByStatus("OPEN");
    }

    public Alert updateStatus(Long id, String status, String notes) {
        Alert alert = repo.findById(id).orElseThrow();
        alert.setStatus(status);
        alert.setNotes(notes);
        if ("RESOLVED".equals(status)) {
            alert.setResolvedDate(LocalDateTime.now());
        }
        return repo.save(alert);
    }

    public List<Alert> searchAlerts(String query) {
        return repo.searchAlerts(query);
    }
}