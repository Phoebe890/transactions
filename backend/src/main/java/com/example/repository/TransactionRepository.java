package com.example.repository;

import com.example.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDateTime;
import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByFlaggedTrue();
    
    @Query("SELECT t FROM Transaction t WHERE " +
           "(:recipient IS NULL OR t.recipientAccount LIKE %:recipient%) AND " +
           "(:start IS NULL OR t.transactionDate >= :start) AND " +
           "(:end IS NULL OR t.transactionDate <= :end) AND " +
           "(:min IS NULL OR t.amount >= :min) AND " +
           "(:max IS NULL OR t.amount <= :max)")
    List<Transaction> searchTransactions(
        @Param("recipient") String recipient,
        @Param("start") LocalDateTime start,
        @Param("end") LocalDateTime end,
        @Param("min") Double min,
        @Param("max") Double max);
}