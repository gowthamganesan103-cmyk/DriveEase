package com.driveease.backend.dto;

import com.driveease.backend.entity.Booking;
import java.time.LocalDateTime;

public record BookingResponse(
        Long id,
        Long carId,
        String carBrand,
        String carModel,
        String registrationNumber,
        String customerName,
        String customerEmail,
        LocalDateTime bookingStart,
        LocalDateTime bookingEnd,
        LocalDateTime checkInTime,
        LocalDateTime checkOutTime,
        Double totalAmount,
        Double extraCharge,
        String status,
        LocalDateTime createdAt
) {
    public static BookingResponse from(Booking booking) {
        return new BookingResponse(
                booking.getId(),
                booking.getCar().getId(),
                booking.getCar().getBrand(),
                booking.getCar().getModel(),
                booking.getCar().getRegistrationNumber(),
                booking.getCustomer().getName(),
                booking.getCustomer().getEmail(),
                booking.getBookingStart(),
                booking.getBookingEnd(),
                booking.getCheckInTime(),
                booking.getCheckOutTime(),
                booking.getTotalAmount(),
                booking.getExtraCharge(),
                booking.getStatus(),
                booking.getCreatedAt()
        );
    }
}