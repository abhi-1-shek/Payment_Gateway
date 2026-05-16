package com.paymentgateway.repository;

import com.paymentgateway.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    
    Optional<Payment> findByTransactionId(String transactionId);
    
    List<Payment> findByCustomerEmail(String customerEmail);
    
    List<Payment> findByPaymentStatus(String paymentStatus);
    
    List<Payment> findByCustomerNameContaining(String customerName);
    
    @Query("SELECT p FROM Payment p WHERE p.amount BETWEEN :minAmount AND :maxAmount")
    List<Payment> findPaymentsBetweenAmounts(@Param("minAmount") java.math.BigDecimal minAmount, 
                                              @Param("maxAmount") java.math.BigDecimal maxAmount);
}