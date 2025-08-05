package com.example.repository;

import com.example.model.Alert;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface AlertRepository extends JpaRepository<Alert, Long> {
    List<Alert> findByStatus(String status);
    List<Alert> findByAssignedTo(String assignedTo);
    List<Alert> findByStatusAndAssignedTo(String status, String assignedTo);
    
    @Query("SELECT a FROM Alert a WHERE " +
    "LOWER(a.transaction.recipientAccount) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
    "LOWER(a.notes) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
    "LOWER(a.reason) LIKE LOWER(CONCAT('%', :query, '%'))")
List<Alert> searchAlerts(@Param("query") String query);
}