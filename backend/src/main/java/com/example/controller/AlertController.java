package com.example.controller;



import org.springframework.web.bind.annotation.*;

import com.example.model.Alert;
import com.example.service.AlertService;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
public class AlertController {
    private final AlertService service;

    public AlertController(AlertService service) {
        this.service = service;
    }

    @GetMapping("/open")
    public List<Alert> getOpenAlerts() {
        return service.getOpenAlerts();
    }

    @PutMapping("/{id}")
    public Alert updateAlert(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam(required = false) String notes) {
        return service.updateStatus(id, status, notes);
    }

    @GetMapping("/search")
    public List<Alert> searchAlerts(@RequestParam String query) {
        return service.searchAlerts(query);
    }
}