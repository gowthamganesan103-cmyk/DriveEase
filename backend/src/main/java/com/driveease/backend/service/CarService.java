package com.driveease.backend.service;

import com.driveease.backend.entity.Car;
import com.driveease.backend.entity.User;
import com.driveease.backend.repository.CarRepository;
import com.driveease.backend.repository.UserRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarService {

    private final CarRepository carRepository;
    private final UserRepository userRepository;

    public CarService(
            CarRepository carRepository,
            UserRepository userRepository) {
        this.carRepository = carRepository;
        this.userRepository = userRepository;
    }

    public Car addCar(Car car, String ownerEmail) {

        User owner = userRepository.findByEmail(ownerEmail)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        if (!"OWNER".equals(owner.getRole())) {
            throw new RuntimeException("Only owners can add cars");
        }

        if (carRepository.existsByRegistrationNumber(
                car.getRegistrationNumber())) {
            throw new RuntimeException("Registration number already exists");
        }

        car.setOwner(owner);
        car.setAvailable(true);

        return carRepository.save(car);
    }

    public List<Car> getOwnerCars(String ownerEmail) {

        User owner = userRepository.findByEmail(ownerEmail)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        return carRepository.findByOwner(owner);
    }

    public List<Car> getAvailableCars() {
        return carRepository.findByAvailableTrue();
    }

    public Car updateCar(Long carId, Car updatedCar, String ownerEmail) {

        Car existingCar = carRepository.findById(carId)
                .orElseThrow(() -> new RuntimeException("Car not found"));

        if (!existingCar.getOwner().getEmail().equals(ownerEmail)) {
            throw new RuntimeException("You can only update your own cars");
        }

        existingCar.setBrand(updatedCar.getBrand());
        existingCar.setModel(updatedCar.getModel());
        existingCar.setFuelType(updatedCar.getFuelType());
        existingCar.setTransmission(updatedCar.getTransmission());
        existingCar.setSeats(updatedCar.getSeats());
        existingCar.setPricePerDay(updatedCar.getPricePerDay());
        existingCar.setLocation(updatedCar.getLocation());
        existingCar.setImageUrl(updatedCar.getImageUrl());

        return carRepository.save(existingCar);
    }

    public void deleteCar(Long carId, String ownerEmail) {

        Car car = carRepository.findById(carId)
                .orElseThrow(() -> new RuntimeException("Car not found"));

        if (!car.getOwner().getEmail().equals(ownerEmail)) {
            throw new RuntimeException("You can only delete your own cars");
        }

        carRepository.delete(car);
    }
}