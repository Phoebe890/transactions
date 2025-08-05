package com.example.service;

import com.example.model.Alert;
import com.example.model.Transaction;
import com.example.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransactionService {
    private final TransactionRepository repo;
    private final AlertService alertService;
    @Value("${app.risk-threshold}")
    private double threshold;

    public TransactionService(TransactionRepository repo, AlertService alertService) {
    this.repo = repo;
    this.alertService = alertService;
}

    public Transaction create(Transaction t) {
        t.setTransactionDate(LocalDateTime.now());
        t.setStatus("COMPLETED");
        t.setFlagged(t.getAmount() > threshold);
        if(t.isFlagged()){ t.setFlagReason("Amount exceeds threshold");
        System.out.println("Creating alert for transaction: " + t.getId());
        // Create a new alert for this transaction
            createAlertForTransaction(t);}
        return repo.save(t);
    }
    // Helper method to create an alert
    private void createAlertForTransaction(Transaction t) {
        Alert alert = new Alert();
        alert.setTransaction(t);
        alert.setStatus("OPEN");
        alert.setReason(t.getFlagReason());
        alert.setCreatedDate(LocalDateTime.now());
        alertService.save(alert); // Save the alert
    }

    public List<Transaction> getFlagged() {
        return repo.findByFlaggedTrue();
    }
}