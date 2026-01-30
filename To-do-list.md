# SRM SmartMove – Development To-Do List

A phased checklist for building SRM SmartMove (React Native + Node.js + MongoDB) as per PRD and Design documents.

---

## Phase 1: Project & Environment Setup

- [x] **1.1** Create monorepo or separate repos: `backend/`, `mobile/`, (optional) `scripts/`
- [x] **1.2** Backend: Initialize Node.js project with Express.js, add `package.json`, `.env` template
- [x] **1.3** Backend: Configure MongoDB connection (connection string, retry logic)
- [x] **1.4** Mobile: Initialize React Native project (Android & iOS)
- [x] **1.5** Mobile: Set up navigation (e.g. React Navigation), folder structure (screens, components, services, store)
- [x] **1.6** Document environment variables and run instructions in README

---

## Phase 2: Database & Simulated Data

- [x] **2.1** Create MongoDB database and collections: `gate_traffic`, `parking_status`
- [x] **2.2** Define Mongoose (or native) schemas for:
  - `gate_traffic`: gateId, direction, vehicleCount, congestionLevel, timestamp
  - `parking_status`: zoneId, totalSlots, occupiedSlots, availableSlots, lastUpdated
- [x] **2.3** Build seed/script to populate simulated data:
  - Gates: Arch Gate, Chola Statue Gate, Vallamai Main Gate (IN/OUT)
  - Parking zones with sample occupancy
  - Peak traffic intervals and daily volume metrics
- [x] **2.4** Add indexes on timestamp, gateId, zoneId for query performance

---

## Phase 3: Backend APIs

- [x] **3.1** Traffic Service: API to fetch gate-wise vehicle counts and congestion (e.g. `GET /api/traffic/gates`, `GET /api/traffic/gates/:gateId`)
- [x] **3.2** Parking Service: API to fetch parking status per zone (e.g. `GET /api/parking`, `GET /api/parking/:zoneId`)
- [x] **3.3** Recommendation Engine: API that returns best gate and best parking zone based on congestion and availability
- [x] **3.4** Analytics Service: APIs for live trends, peak hour highlights, gate comparison (e.g. `GET /api/analytics/trends`, `GET /api/analytics/peaks`)
- [x] **3.5** Add request validation, error handling, and consistent JSON response format
- [x] **3.6** Enable CORS for mobile app origin
- [x] **3.7** (Optional) Add health check endpoint for monitoring

---

## Phase 4: Mobile – Core Structure

- [x] **4.1** Set up API client (axios/fetch) with base URL and interceptors
- [x] **4.2** Create service layer: `trafficService`, `parkingService`, `recommendationService`, `analyticsService`
- [x] **4.3** Set up global state management (Context/Redux/Zustand) for traffic, parking, and user preferences
- [x] **4.4** Define design tokens: dark theme, colors (Green / Yellow / Red semantics), typography, spacing
- [x] **4.5** Build reusable UI components: cards, status badges, loading states, error states

---

## Phase 5: Mobile – Screens & Features

### Home Dashboard (PRD §9.1, Design §10.2)

- [x] **5.1** Campus map view (static or simple interactive map)
- [x] **5.2** Gate congestion indicators (color-coded: Green / Yellow / Red)
- [x] **5.3** Smart gate recommendation card (show suggested gate with ETA/comparison)
- [x] **5.4** Pull-to-refresh or auto-refresh for live feel

### Traffic Analytics (PRD §9.2, Design §10.2)

- [x] **5.5** Live vehicle trends (simulated) – chart or list view
- [x] **5.6** Peak hour highlights
- [x] **5.7** Gate comparison (e.g. bar/line charts or summary cards)

### Parking View (PRD §9.3)

- [x] **5.8** Parking lot list with zone names
- [x] **5.9** Available slots per zone, color-coded occupancy (Green / Yellow / Red)
- [x] **5.10** Recommend nearest parking with availability (from Recommendation Engine API)

### Navigation (PRD §9.4)

- [x] **5.11** Gate → Parking routing (integrate map/directions or deep link to maps app)
- [x] **5.12** (Future) Slot-level navigation – document as backlog

---

## Phase 6: UI/UX & Polish (PRD §10, Design §11)

- [x] **6.1** Apply minimalistic dark theme across all screens
- [x] **6.2** Ensure 1–2 tap decision making for key actions (e.g. “Use this gate”, “Navigate to parking”)
- [x] **6.3** Add smooth animations for state changes (e.g. congestion level, slot count updates)
- [x] **6.4** Consistent color semantics: Green = Free/Low, Yellow = Moderate, Red = Congested/Full
- [x] **6.5** Handle loading and error states on every data-dependent screen
- [x] **6.6** Test on both Android and iOS; fix platform-specific issues

---

## Phase 7: Security & Performance (PRD §12, Design §12–13)

- [x] **7.1** Use HTTPS for all API calls (and HTTPS backend in production)
- [x] **7.2** Ensure no facial recognition; only aggregated vehicle counts (document in code/comments)
- [x] **7.3** Encrypt sensitive config; avoid storing secrets in client
- [x] **7.4** Backend: Add rate limiting and input validation on public endpoints
- [x] **7.5** Implement API response caching for non-critical data where appropriate
- [x] **7.6** Throttle UI refresh intervals to avoid excessive API calls
- [x] **7.7** (Future) Role-based admin access – document scope

---

## Phase 8: Testing & Documentation

- [x] **8.1** Backend: Unit tests for recommendation logic and key services
- [x] **8.2** Backend: Integration tests for main API routes
- [ ] **8.3** Mobile: Smoke test critical flows (open app → see gates → see parking → get recommendation)
- [x] **8.4** Update README with: setup, env vars, how to run backend + mobile + seed data
- [x] **8.5** Document simulated data sources and how to replace with live IoT later

---

## Phase 9: Deployment & Handoff

- [ ] **9.1** Backend: Deploy to cloud (e.g. Railway, Render, AWS) with MongoDB (Atlas or self-hosted)
- [ ] **9.2** Mobile: Configure build for Android (APK/AAB) and iOS (TestFlight/App Store if applicable)
- [x] **9.3** Set production API base URL and environment config in app
- [ ] **9.4** Define success metrics to track (e.g. gate wait time, parking discovery time) – instrumentation optional for v1

---

## Future Enhancements (Backlog)

- [ ] WebSocket-based live updates (Design §16)
- [ ] AI-based traffic prediction (PRD §13)
- [ ] Event-aware congestion handling
- [ ] Emergency vehicle priority routing
- [ ] Slot-level IoT parking integration
- [ ] Integration with SRM student apps
- [ ] Visitor parking allocation
- [ ] Edge processing layer implementation when live devices available

---

## Reference

- **PRD:** `PRD.md` – use cases, features, collections, UI guidelines
- **Design:** `Design.md` – architecture, services, DB schema, recommendation logic, security

Mark items complete as you go. Adjust order within phases if dependencies require it.
