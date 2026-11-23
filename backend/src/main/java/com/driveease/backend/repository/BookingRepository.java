package com.driveease.backend.repository;

import com.driveease.backend.entity.Booking;
import com.driveease.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByCustomer(User customer);

    List<Booking> findByStatus(String status);

    @Query("SELECT b FROM Booking b WHERE b.car.id = :carId " +
           "AND b.status IN :statuses " +
           "AND b.bookingStart < :end " +
           "AND b.bookingEnd > :start")
    List<Booking> findOverlappingBookings(
            @Param("carId") Long carId,
            @Param("statuses") List<String> statuses,
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );
}