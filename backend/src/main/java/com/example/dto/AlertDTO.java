package com.example.dto;

import com.example.model.Transaction;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class AlertDTO {
    private Long id;
    private Transaction transaction;
    private String status;
    private String notes;
    private String assignedTo;
    private LocalDateTime createdDate;
    private LocalDateTime resolvedDate;
}
