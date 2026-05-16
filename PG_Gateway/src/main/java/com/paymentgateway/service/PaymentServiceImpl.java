package com.paymentgateway.service;

import com.paymentgateway.dto.PaymentRequest;
import com.paymentgateway.dto.PaymentResponse;
import com.paymentgateway.entity.Payment;
import com.paymentgateway.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class PaymentServiceImpl implements PaymentService {
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    @Override
    public PaymentResponse createPayment(PaymentRequest paymentRequest) {
        // Check if transaction ID already exists
        if (paymentRepository.findByTransactionId(paymentRequest.getTransactionId()).isPresent()) {
            throw new RuntimeException("Transaction ID already exists: " + paymentRequest.getTransactionId());
        }
        
        Payment payment = new Payment(
            paymentRequest.getTransactionId(),
            paymentRequest.getCustomerName(),
            paymentRequest.getCustomerEmail(),
            paymentRequest.getAmount(),
            paymentRequest.getCurrency(),
            paymentRequest.getPaymentMethod(),
            paymentRequest.getPaymentStatus(),
            paymentRequest.getPaymentDate(),
            paymentRequest.getDescription(),
            paymentRequest.getCardLastFourDigits(),
            paymentRequest.getBillingAddress()
        );
        
        Payment savedPayment = paymentRepository.save(payment);
        return convertToResponse(savedPayment);
    }
    
    @Override
    public PaymentResponse getPaymentById(Long id) {
        Payment payment = paymentRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Payment not found with id: " + id));
        return convertToResponse(payment);
    }
    
    @Override
    public PaymentResponse getPaymentByTransactionId(String transactionId) {
        Payment payment = paymentRepository.findByTransactionId(transactionId)
            .orElseThrow(() -> new RuntimeException("Payment not found with transaction ID: " + transactionId));
        return convertToResponse(payment);
    }
    
    @Override
    public List<PaymentResponse> getAllPayments() {
        List<Payment> payments = paymentRepository.findAll();
        return payments.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    public PaymentResponse updatePayment(Long id, PaymentRequest paymentRequest) {
        Payment existingPayment = paymentRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Payment not found with id: " + id));
        
        // Update fields
        existingPayment.setCustomerName(paymentRequest.getCustomerName());
        existingPayment.setCustomerEmail(paymentRequest.getCustomerEmail());
        existingPayment.setAmount(paymentRequest.getAmount());
        existingPayment.setCurrency(paymentRequest.getCurrency());
        existingPayment.setPaymentMethod(paymentRequest.getPaymentMethod());
        existingPayment.setPaymentStatus(paymentRequest.getPaymentStatus());
        existingPayment.setPaymentDate(paymentRequest.getPaymentDate());
        existingPayment.setDescription(paymentRequest.getDescription());
        existingPayment.setCardLastFourDigits(paymentRequest.getCardLastFourDigits());
        existingPayment.setBillingAddress(paymentRequest.getBillingAddress());
        
        Payment updatedPayment = paymentRepository.save(existingPayment);
        return convertToResponse(updatedPayment);
    }
    
    @Override
    public void deletePayment(Long id) {
        Payment payment = paymentRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Payment not found with id: " + id));
        paymentRepository.delete(payment);
    }
    
    @Override
    public List<PaymentResponse> getPaymentsByCustomerEmail(String email) {
        List<Payment> payments = paymentRepository.findByCustomerEmail(email);
        return payments.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    public List<PaymentResponse> getPaymentsByStatus(String status) {
        List<Payment> payments = paymentRepository.findByPaymentStatus(status);
        return payments.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    private PaymentResponse convertToResponse(Payment payment) {
        PaymentResponse response = new PaymentResponse();
        response.setId(payment.getId());
        response.setTransactionId(payment.getTransactionId());
        response.setCustomerName(payment.getCustomerName());
        response.setCustomerEmail(payment.getCustomerEmail());
        response.setAmount(payment.getAmount());
        response.setCurrency(payment.getCurrency());
        response.setPaymentMethod(payment.getPaymentMethod());
        response.setPaymentStatus(payment.getPaymentStatus());
        response.setPaymentDate(payment.getPaymentDate());
        response.setDescription(payment.getDescription());
        response.setCardLastFourDigits(payment.getCardLastFourDigits());
        response.setBillingAddress(payment.getBillingAddress());
        response.setCreatedAt(payment.getCreatedAt());
        response.setUpdatedAt(payment.getUpdatedAt());
        return response;
    }
}