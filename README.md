# DriveEase – Car Rental Management System

## About the Project
DriveEase is a car rental web application that allows customers to browse available cars, book vehicles for selected dates, and manage their rentals. Car owners can list and manage their vehicles.

The system provides a secure booking process with check-in, check-out, booking validation, cancellation, and late-return fee calculation.

## Features

### Customer
- Register and log in securely
- View available cars
- Book cars for selected dates
- View personal bookings
- Cancel bookings
- Check-in when the rental starts
- Check-out when returning the car
- View booking status

### Car Owner
- Add cars
- View own cars
- Update car details
- Delete cars
- Manage car availability
- View customer bookings

### Booking System
- Automatic rental amount calculation
- Prevent overlapping bookings
- Booking ownership validation
- Check-in and check-out management
- Booking cancellation
- 15-minute grace period for late returns
- Late fee calculation for delayed returns

## Technologies Used

### Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Maven

### Database
- MySQL

### Frontend
- React
- Vite
- Tailwind CSS
- JavaScript

## Booking & Late Return Policy
- Rental charges are calculated based on the booking duration.
- Customers can check-in only during their valid booking period.
- Only the customer who owns the booking can perform check-in and check-out.
- A 15-minute grace period is provided for returns.
- Late returns incur an additional charge of ₹300 per hour, rounded up.

## Backend API Endpoints

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`

### Cars
- `POST /api/cars`
- `GET /api/cars/available`
- `GET /api/cars/my-cars`
- `PUT /api/cars/{id}`
- `DELETE /api/cars/{id}`

### Bookings
- `POST /api/bookings`
- `GET /api/bookings/my-bookings`
- `GET /api/bookings/owner-bookings`
- `POST /api/bookings/{id}/check-in`
- `POST /api/bookings/{id}/check-out`
- `POST /api/bookings/{id}/cancel`

## Backend Setup

1. Install Java and MySQL.
2. Create the MySQL database `driveease_db`.
3. Configure the database credentials in `application.properties`.
4. Navigate to the backend folder.
5. Run the application:

```bash
mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

## Frontend Setup

1. Install Node.js.
2. Navigate to the frontend folder.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5174`

## Project Goal

The goal of DriveEase is to make car rental management easier, more secure, and more efficient by providing a digital platform for customers and vehicle owners.