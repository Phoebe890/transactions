package com.example.model;

import lombok.Data;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Data @Entity
public class Transaction {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String senderAccount;
    private String recipientAccount;
    private Double amount;
    private String currency;
    private String transactionReference;
    private LocalDateTime transactionDate;
    private String status;
    private String description;
    @Enumerated(EnumType.STRING)
    private TransactionType type;
    private boolean flagged;
    private String flagReason;

    public enum TransactionType {
        TRANSFER, PAYMENT, DEPOSIT, WITHDRAWAL
    }
}