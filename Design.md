# SRM SmartMove – System Design Document

## 1. Introduction

**Product:** SRM SmartMove
**Campus:** SRM Institute of Science and Technology – Kattankulathur (SRM KTR)
**Document Type:** System Design Document
**Target Audience:** Developers, reviewers, evaluators, system architects

This document describes the **technical and architectural design** of SRM SmartMove, a real-time campus traffic and parking management system built using **5G, IoT, MongoDB, and React Native**. The design currently relies on **simulated traffic data** and is fully scalable to live IoT deployments.

---

## 2. Design Goals

* Real-time traffic visibility with minimal latency
* Scalable architecture for hundreds of IoT devices
* Fault-tolerant and modular backend
* Clean, minimalistic, and responsive mobile UI
* Clear separation of concerns between data ingestion, processing, and presentation

---

## 3. High-Level Architecture

### 3.1 Architecture Overview

```
[5G Cameras & IoT Sensors]
            ↓
     [Edge Processing]
            ↓
        [MongoDB]
            ↓
      [Backend APIs]
            ↓
     [React Native App]
```

---

## 4. Data Sources & Simulation Strategy

### 4.1 Live Data (Future)

* CCTV cameras at campus gates
* IoT parking sensors per zone / slot
* 5G connectivity for all devices

### 4.2 Simulated Data (Current)

Since live devices are unavailable, the system uses **aggregated CSV-based metrics** derived from:

* Gate-wise total vehicle counts
* Time-based traffic peaks
* Average daily traffic volumes
* Gate traffic share percentages

Only **high-signal data** is ingested to simulate real-world behavior.

---

## 5. Importance of 5G in the Design

### 5.1 Why 5G Is Mandatory

* **Ultra-low latency:** Enables sub-second traffic updates
* **High throughput:** Supports multiple live video streams
* **Massive IoT density:** Hundreds of sensors without network congestion
* **Edge computing compatibility:** Reduces backend load

Without 5G, real-time routing and congestion avoidance would not be feasible.

---

## 6. Edge Processing Layer

### Responsibilities

* Vehicle counting from camera feeds
* Direction classification (IN / OUT)
* Parking occupancy aggregation
* Noise filtering and data compression

### Benefits

* Reduced bandwidth usage
* Faster decision-making
* Improved scalability

---

## 7. Backend System Design

### 7.1 Technology Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB
* **Communication:** REST APIs (WebSockets – future)

---

### 7.2 Backend Services

| Service               | Responsibility                 |
| --------------------- | ------------------------------ |
| Traffic Service       | Gate-wise congestion analysis  |
| Parking Service       | Slot availability tracking     |
| Recommendation Engine | Best gate / parking suggestion |
| Analytics Service     | Trends, peaks, summaries       |

---

## 8. Database Design (MongoDB)

### 8.1 gate_traffic Collection

```json
{
  "gateId": "arch_gate",
  "direction": "IN",
  "vehicleCount": 520,
  "congestionLevel": "HIGH",
  "timestamp": "2025-09-05T12:30:00Z"
}
```

### 8.2 parking_status Collection

```json
{
  "zoneId": "main_parking_A",
  "totalSlots": 200,
  "occupiedSlots": 172,
  "availableSlots": 28,
  "lastUpdated": "2025-09-05T12:31:00Z"
}
```

---

## 9. Recommendation Logic Design

### 9.1 Gate Recommendation

Inputs:

* Vehicle count per gate
* Historical peak thresholds

Logic:

* Rank gates by congestion level
* Suggest gate with lowest delay

Output:

* Best gate with ETA comparison

---

### 9.2 Parking Recommendation

Inputs:

* Parking availability
* Distance from entry gate

Logic:

* Filter zones with available slots
* Sort by proximity and availability

---

## 10. Mobile Application Design (React Native)

### 10.1 Architecture

* Component-based UI
* Service layer for API calls
* Global state management

### 10.2 Key Screens

* Home Dashboard
* Traffic Analytics
* Parking Availability
* Navigation View

---

## 11. UI / UX Design System

### Design Principles

* Minimalistic layout
* Dark mode by default
* Clear visual hierarchy
* Real-time feedback animations

### Color Semantics

* Green: Low traffic / Available
* Yellow: Moderate
* Red: High congestion / Full

---

## 12. Performance Considerations

* API caching for non-critical updates
* Throttled UI refresh intervals
* Edge filtering of redundant data

---

## 13. Security Design

* HTTPS for all API calls
* Encrypted data at rest
* No storage of raw camera footage
* Role-based access for admins

---

## 14. Scalability & Fault Tolerance

* Horizontally scalable backend
* MongoDB replication support
* Device-level fault isolation

---

## 15. Limitations (Current Phase)

* Simulated data only
* No live navigation routing
* Slot-level parking not implemented

---

## 16. Future Enhancements

* WebSocket-based live updates
* AI traffic prediction models
* Slot-level IoT integration
* Emergency response routing

---

## 17. Conclusion

This design enables SRM SmartMove to function as a **real-time, scalable, and production-ready smart campus system**. The architecture ensures that once live 5G-enabled IoT devices are introduced, the application can seamlessly transition from simulation to real-time deployment without major redesign.
