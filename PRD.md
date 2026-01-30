# SRM SmartMove – Product Requirements Document (PRD)

## 1. Overview

**Product Name:** SRM SmartMove
**Platform:** React Native (Android & iOS)
**Domain:** Smart Campus | Traffic & Parking Management
**Campus:** SRM Institute of Science and Technology – Kattankulathur (SRM KTR)

SRM SmartMove is a real-time campus mobility application designed to manage gate traffic and parking congestion inside the SRM KTR campus. The system leverages **5G-connected cameras and IoT devices**, with data processed and stored in MongoDB and consumed by a React Native mobile application to provide **live, actionable insights** to users.

This PRD uses **simulated traffic data** (CSV-based analytics dashboards) in place of live IoT feeds.

---

## 2. Problem Statement

* Heavy congestion at primary entry points (Arch Gate) during peak hours
* Underutilized secondary gates (Vallamai Gate)
* No visibility into real-time parking availability
* Drivers waste time circling campus roads
* Traffic decisions are reactive and manual

---

## 3. Goals & Objectives

* Reduce congestion at high-traffic gates
* Balance vehicle inflow across multiple gates
* Provide real-time parking availability
* Guide users directly to optimal gates and parking lots
* Demonstrate the importance of **5G for ultra-low latency campus systems**

---

## 4. Key Use Cases

### 4.1 Smart Gate Recommendation

**Scenario:** User approaches Arch Gate

**System Behavior:**

* Detects high vehicle inflow at Arch Gate
* Compares with Vallamai Gate traffic
* Suggests alternative gate with lower congestion

**User Outcome:** Faster campus entry

---

### 4.2 Real-Time Parking Availability

**Scenario:** User enters campus by car or bike

**System Behavior:**

* Displays available parking slots per zone
* Shows occupancy trends
* Recommends nearest parking with availability

---

### 4.3 Internal Navigation

* Gate-to-parking navigation
* Parking-to-building routing (future scope)

---

## 5. Importance of 5G in This System (Critical Section)

### Why 5G Is Essential

* **Ultra-low latency (1–10 ms):** Enables real-time gate congestion detection
* **High bandwidth:** Supports continuous live camera feeds
* **Massive device connectivity:** Hundreds of cameras & IoT sensors
* **Edge computing support:** Vehicle counting processed near source

Without 5G:

* Delayed traffic updates
* Inaccurate recommendations
* Poor user trust

With 5G:

* Instant traffic redirection
* Accurate parking availability
* Truly real-time campus intelligence

---

## 6. Simulated Data Used (From Dashboard)

Since live IoT data is unavailable, the following **key simulated metrics** are used:

### 6.1 Selected Important Data Only

* **Gate-wise vehicle counts**

  * Arch Gate IN / OUT
  * Chola Statue Gate IN / OUT
  * Vallamai Main Gate IN / OUT

* **Peak traffic interval**

  * Example: `2025-09-05 12:30`

* **Average daily volume**

  * Example: `~5,000 vehicles/day`

* **Relative gate traffic share (%)**

  * Used to simulate congestion comparison

> Raw per-minute data and less significant cameras are intentionally excluded to keep simulations realistic and lightweight.

---

## 7. System Architecture (High Level)

```
5G Cameras + IoT Sensors
        ↓
Edge Processing (Vehicle Count)
        ↓
MongoDB (Real-time Collections)
        ↓
Backend APIs (Node.js)
        ↓
React Native App
```

---

## 8. Backend Design (Simulated)

### MongoDB Collections

#### gate_traffic

```json
{
  "gateId": "arch_gate",
  "direction": "IN",
  "vehicleCount": 520,
  "congestionLevel": "HIGH",
  "timestamp": "2025-09-05T12:30:00Z"
}
```

#### parking_status

```json
{
  "parkingZone": "Main_Parking_A",
  "totalSlots": 200,
  "occupiedSlots": 172,
  "availableSlots": 28,
  "lastUpdated": "2025-09-05T12:31:00Z"
}
```

---

## 9. Mobile Application Features (React Native)

### 9.1 Home Dashboard

* Campus map
* Gate congestion indicators
* Smart gate recommendation card

### 9.2 Traffic Analytics View

* Live vehicle trends (simulated)
* Peak hour highlights
* Gate comparison charts

### 9.3 Parking View

* Parking lot list
* Available slots
* Color-coded occupancy

### 9.4 Navigation

* Gate → Parking routing
* Future: Slot-level navigation

---

## 10. UI / UX Guidelines

* Minimalistic dark theme
* Smooth animations
* Color coding:

  * Green: Free / Low traffic
  * Yellow: Moderate
  * Red: Congested / Full
* 1–2 tap decision making

---

## 11. IoT Parking System (Conceptual)

* IR / Ultrasonic sensors per slot or zone
* Microcontroller with 5G module
* Sends slot occupancy every few seconds

**Benefits:**

* Accurate parking data
* No manual monitoring
* Highly scalable

---

## 12. Security & Privacy

* No facial recognition
* Aggregated vehicle counts only
* Encrypted data transmission
* Role-based admin access

---

## 13. Future Enhancements

* AI-based traffic prediction
* Event-aware congestion handling
* Emergency vehicle priority routing
* Integration with SRM student apps
* Visitor parking allocation

---

## 14. Success Metrics

* Reduced average gate waiting time
* Improved parking discovery time
* Balanced gate utilization
* Increased app adoption during peak hours

---

## 15. Conclusion

SRM SmartMove demonstrates how **5G + IoT + real-time analytics** can solve real campus mobility problems. Even with simulated data, the system architecture and application design are production-ready and scalable for live deployment.
