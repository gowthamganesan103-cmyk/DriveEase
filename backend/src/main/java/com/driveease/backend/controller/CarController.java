package com.driveease.backend.controller;

import com.driveease.backend.dto.CarResponse;
import com.driveease.backend.entity.Car;
import com.driveease.backend.service.CarService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "http://localhost:5173")
public class CarController {

    private final CarService carService;

    public CarController(CarService carService) {
        this.carService = carService;
    }

    @PostMapping
    public ResponseEntity<?> addCar(@RequestBody Car car, Authentication authentication) {
        try {
            Car savedCar = carService.addCar(car, authentication.getName());
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(CarResponse.from(savedCar));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/my-cars")
    public ResponseEntity<List<CarResponse>> getMyCars(Authentication authentication) {
        List<CarResponse> cars = carService.getOwnerCars(authentication.getName())
                .stream()
                .map(CarResponse::from)
                .toList();

        return ResponseEntity.ok(cars);
    }

    @GetMapping("/available")
    public ResponseEntity<List<CarResponse>> getAvailableCars() {
        List<CarResponse> cars = carService.getAvailableCars()
                .stream()
                .map(CarResponse::from)
                .toList();

        return ResponseEntity.ok(cars);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateCar(
            @PathVariable Long id,
            @RequestBody Car car,
            Authentication authentication) {
        try {
            Car updatedCar = carService.updateCar(id, car, authentication.getName());
            return ResponseEntity.ok(CarResponse.from(updatedCar));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCar(
            @PathVariable Long id,
            Authentication authentication) {
        try {
            carService.deleteCar(id, authentication.getName());
            return ResponseEntity.ok(Map.of("message", "Car deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }
}