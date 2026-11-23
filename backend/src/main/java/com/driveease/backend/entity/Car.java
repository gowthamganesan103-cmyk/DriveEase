package com.driveease.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "cars")
@Data
public class Car {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String brand;

    private String model;

    @Column(unique = true, nullable = false)
    private String registrationNumber;

    private String fuelType;

    private String transmission;

    private Integer seats;

    private Double pricePerDay;

    private String location;

    private String imageUrl;

    private Boolean available = true;

    @ManyToOne
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    private LocalDateTime createdAt = LocalDateTime.now();
}