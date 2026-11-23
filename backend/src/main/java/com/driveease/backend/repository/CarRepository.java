package com.driveease.backend.repository;

import com.driveease.backend.entity.Car;
import com.driveease.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CarRepository extends JpaRepository<Car, Long> {

    List<Car> findByOwner(User owner);

    List<Car> findByAvailableTrue();

    Optional<Car> findByRegistrationNumber(String registrationNumber);

    boolean existsByRegistrationNumber(String registrationNumber);
}