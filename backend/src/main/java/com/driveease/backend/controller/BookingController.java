package com.driveease.backend.controller;

import com.driveease.backend.dto.BookingResponse;
import com.driveease.backend.entity.Booking;
import com.driveease.backend.service.BookingService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public ResponseEntity<?> createBooking(
            @RequestBody Map<String, String> request,
            Authentication authentication) {
        try {
            Long carId = Long.parseLong(request.get("carId"));
            LocalDateTime start = LocalDateTime.parse(request.get("bookingStart"));
            LocalDateTime end = LocalDateTime.parse(request.get("bookingEnd"));

            Booking booking = bookingService.createBooking(
                    carId, start, end, authentication.getName());

            return ResponseEntity.ok(BookingResponse.from(booking));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/my-bookings")
    public ResponseEntity<List<BookingResponse>> getMyBookings(
            Authentication authentication) {
        List<BookingResponse> bookings = bookingService
                .getMyBookings(authentication.getName())
                .stream()
                .map(BookingResponse::from)
                .toList();

        return ResponseEntity.ok(bookings);
    }

    @PostMapping("/{id}/check-in")
    public ResponseEntity<?> checkIn(
            @PathVariable Long id,
            Authentication authentication) {
        try {
            Booking booking = bookingService.checkIn(id, authentication.getName());
            return ResponseEntity.ok(BookingResponse.from(booking));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/{id}/check-out")
    public ResponseEntity<?> checkOut(
            @PathVariable Long id,
            Authentication authentication) {
        try {
            Booking booking = bookingService.checkOut(id, authentication.getName());
            return ResponseEntity.ok(BookingResponse.from(booking));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }
}