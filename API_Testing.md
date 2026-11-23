\# DriveEase – Backend API Testing Report



\## 1. Authentication Testing



| Test | Expected Result | Status |

|---|---|---|

| Register new customer | Registration successful | PASS |

| Login with valid credentials | JWT token generated | PASS |

| Authenticated request | Access granted | PASS |



\## 2. Car Management Testing



| Test | Expected Result | Status |

|---|---|---|

| View available cars | Available cars returned | PASS |

| Owner views own cars | Owner car details returned | PASS |

| Car data response | Correct car details | PASS |



\## 3. Booking Testing



| Test | Expected Result | Status |

|---|---|---|

| Create valid booking | Booking created successfully | PASS |

| Calculate rental price | Correct amount calculated | PASS |

| Duplicate date booking | Booking rejected | PASS |

| View my bookings | Own booking displayed | PASS |



\## 4. Check-in Testing



| Test | Expected Result | Status |

|---|---|---|

| Check-in before start date | Rejected | PASS |

| Unauthorized customer check-in | Rejected | PASS |

| Owner check-in to customer's booking | Rejected | PASS |



\## 5. Check-out Testing



| Test | Expected Result | Status |

|---|---|---|

| Check-out without check-in | Rejected | PASS |

| Late return calculation | Extra fee calculated | IMPLEMENTED – NOT YET TESTED |



\## 6. Security Testing



\- JWT authentication enabled

\- Role-based access control

\- Booking ownership validation

\- Unauthorized access blocked

\- Stateless security configuration



\## Conclusion



The DriveEase backend has been implemented and tested for its major authentication, car management, booking, authorization, and rental validation features. The tested core scenarios are working as expected.



