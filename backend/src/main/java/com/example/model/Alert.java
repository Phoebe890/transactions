package com.example.model;

import lombok.Data;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Data @Entity
public class Alert {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne (fetch = FetchType.LAZY)
    @JoinColumn(name = "transaction_id")
    private Transaction transaction;
    
    private String reason;
    private LocalDateTime createdDate;
    private String status; // OPEN, UNDER_REVIEW, RESOLVED
    private String assignedTo;
    private LocalDateTime resolvedDate;
    private String notes;
}