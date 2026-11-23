package com.driveease.backend.dto;

import com.driveease.backend.entity.Car;
import java.time.LocalDateTime;

public record CarResponse(
        Long id,
        String brand,
        String model,
        String registrationNumber,
        String fuelType,
        String transmission,
        Integer seats,
        Double pricePerDay,
        String location,
        String imageUrl,
        Boolean available,
        LocalDateTime createdAt,
        String ownerName,
        String ownerEmail
) {
    public static CarResponse from(Car car) {
        return new CarResponse(
                car.getId(),
                car.getBrand(),
                car.getModel(),
                car.getRegistrationNumber(),
                car.getFuelType(),
                car.getTransmission(),
                car.getSeats(),
                car.getPricePerDay(),
                car.getLocation(),
                car.getImageUrl(),
                car.getAvailable(),
                car.getCreatedAt(),
                car.getOwner().getName(),
                car.getOwner().getEmail()
        );
    }
}