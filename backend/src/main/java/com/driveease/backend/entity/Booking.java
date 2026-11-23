package com.driveease.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
@Data
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "car_id", nullable = false)
    private Car car;

    @ManyToOne
    @JoinColumn(name = "customer_id", nullable = false)
    private User customer;

    private LocalDateTime bookingStart;
    private LocalDateTime bookingEnd;

    private LocalDateTime checkInTime;
    private LocalDateTime checkOutTime;

    private Double totalAmount;
    private Double extraCharge;

    private String status = "BOOKED";

    private LocalDateTime createdAt = LocalDateTime.now();
}