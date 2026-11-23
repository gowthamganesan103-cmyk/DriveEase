package com.driveease.backend.service;

import com.driveease.backend.entity.Booking;
import com.driveease.backend.entity.Car;
import com.driveease.backend.entity.User;
import com.driveease.backend.repository.BookingRepository;
import com.driveease.backend.repository.CarRepository;
import com.driveease.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final CarRepository carRepository;
    private final UserRepository userRepository;

    private static final double LATE_FEE_PER_HOUR = 300.0;
    private static final int GRACE_PERIOD_MINUTES = 15;

    public BookingService(
            BookingRepository bookingRepository,
            CarRepository carRepository,
            UserRepository userRepository) {

        this.bookingRepository = bookingRepository;
        this.carRepository = carRepository;
        this.userRepository = userRepository;
    }

    // ================= CREATE BOOKING =================

    public Booking createBooking(Long carId, LocalDateTime start,
                               LocalDateTime end, String customerEmail) {

        LocalDateTime now = LocalDateTime.now();

        if (start == null || end == null || !end.isAfter(start)) {
            throw new RuntimeException("Invalid booking dates");
        }

        if (start.isBefore(now)) {
            throw new RuntimeException("Booking start must be in the future");
        }

        Car car = carRepository.findById(carId)
                .orElseThrow(() -> new RuntimeException("Car not found"));

        User customer = userRepository.findByEmail(customerEmail)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        if ("OWNER".equals(customer.getRole())) {
            throw new RuntimeException("Owners cannot book cars");
        }

        List<String> activeStatuses = List.of("BOOKED", "ONGOING");

        List<Booking> overlappingBookings =
                bookingRepository.findOverlappingBookings(
                        carId, activeStatuses, start, end);

        if (!overlappingBookings.isEmpty()) {
            throw new RuntimeException(
                    "Car is already booked for the selected dates");
        }

        // Calculate rental days
        long days = Duration.between(start, end).toDays();

        if (Duration.between(start, end).toHours() % 24 != 0) {
            days++;
        }

        if (days < 1) {
            days = 1;
        }

        double total = days * car.getPricePerDay();

        Booking booking = new Booking();
        booking.setCar(car);
        booking.setCustomer(customer);
        booking.setBookingStart(start);
        booking.setBookingEnd(end);
        booking.setTotalAmount(total);
        booking.setExtraCharge(0.0);
        booking.setStatus("BOOKED");

        return bookingRepository.save(booking);
    }

    // ================= MY BOOKINGS =================

    public List<Booking> getMyBookings(String customerEmail) {

        User customer = userRepository.findByEmail(customerEmail)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        return bookingRepository.findByCustomer(customer);
    }

    // ================= CHECK-IN =================

    public Booking checkIn(Long bookingId, String customerEmail) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (!booking.getCustomer().getEmail().equals(customerEmail)) {
            throw new RuntimeException("Unauthorized booking access");
        }

        if (!"BOOKED".equals(booking.getStatus())) {
            throw new RuntimeException("Booking cannot be checked in");
        }

        LocalDateTime now = LocalDateTime.now();

        // Prevent early check-in
        if (now.isBefore(booking.getBookingStart())) {
            throw new RuntimeException(
                    "Check-in is not allowed before booking start time");
        }

        // Prevent check-in after booking expiry
        if (now.isAfter(booking.getBookingEnd())) {
            throw new RuntimeException(
                    "Booking has expired. Check-in is not allowed");
        }

        booking.setCheckInTime(now);
        booking.setStatus("ONGOING");

        booking.getCar().setAvailable(false);
        carRepository.save(booking.getCar());

        return bookingRepository.save(booking);
    }

    // ================= CHECK-OUT =================

    public Booking checkOut(Long bookingId, String customerEmail) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (!booking.getCustomer().getEmail().equals(customerEmail)) {
            throw new RuntimeException("Unauthorized booking access");
        }

        if (!"ONGOING".equals(booking.getStatus())) {
            throw new RuntimeException("Booking is not currently active");
        }

        LocalDateTime actualReturn = LocalDateTime.now();

        booking.setCheckOutTime(actualReturn);

        // Calculate late return duration
        long lateMinutes = Duration.between(
                booking.getBookingEnd(), actualReturn).toMinutes();

        double extraCharge = 0.0;

        // 15-minute grace period
        if (lateMinutes > GRACE_PERIOD_MINUTES) {

            long chargeableMinutes =
                    lateMinutes - GRACE_PERIOD_MINUTES;

            // Round up to the next hour
            extraCharge = Math.ceil(chargeableMinutes / 60.0)
                    * LATE_FEE_PER_HOUR;
        }

        booking.setExtraCharge(extraCharge);

        // Add late fee to the original booking amount
        booking.setTotalAmount(
                booking.getTotalAmount() + extraCharge);

        booking.setStatus("COMPLETED");

        booking.getCar().setAvailable(true);
        carRepository.save(booking.getCar());

        return bookingRepository.save(booking);
    }
}