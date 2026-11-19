# ChatApp // QUANTUM HUD [MERN Edition]

A cyberpunk, sci-fi HUD-themed real-time transmission application rebuilt as a high-performance **MERN Stack** (MongoDB, Express.js, React + Vite + Tailwind CSS, Node.js) architecture with Docker containerization.

---

## ⚡ Architectural Overview

```
                      +---------------------------------------+
                      |       BROWSER CLIENT (React + Vite)   |
                      |  - Cyber-HUD Quantum Interface        |
                      |  - Web Audio Synthesizer Engine       |
                      |  - HTML5 Dynamic Particle Canvas      |
                      +-------------------+-------------------+
                                          |
                        HTTP / REST JSON  | Reverse Proxy /api/
                                          v
                      +-------------------+-------------------+
                      |      EXPRESS.JS / NODE.JS API         |
                      |  - REST Endpoints (/api/messages)     |
                      |  - Health & Diagnostics Handlers      |
                      |  - Mongoose Schema Validation         |
                      +-------------------+-------------------+
                                          |
                              TCP / 27017 | Mongoose Driver
                                          v
                      +-------------------+-------------------+
                      |          MONGODB CLUSTER              |
                      |  - BSON Message Storage               |
                      |  - Indexed by Timestamp               |
                      +---------------------------------------+
```

---

## 🚀 Technology Stack

| Layer | Technology | Key Capabilities |
| :--- | :--- | :--- |
| **Frontend** | **React 18 + Vite** | Ultra-fast HMR, component modularity |
| **Styling** | **Tailwind CSS** | Futuristic cyber-HUD tokens, chamfer polygons, neon glows |
| **Audio** | **Pure Web Audio API** | Zero-dependency synthesizer for transmit/receive/alert sounds |
| **FX & Visuals** | **HTML5 2D Canvas** | Interactive constellation particle engine & CRT scanlines |
| **Backend** | **Express.js & Node.js** | Non-blocking RESTful API server with error middleware |
| **Database** | **MongoDB + Mongoose** | Flexible document store with schema validation & indexing |
| **DevOps** | **Docker & Docker Compose** | Multi-stage Docker builds, health checks, bridge network |

---

## 📂 Project Structure

```text
mern-stack-docker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                  # Mongoose connection & retry logic
│   │   ├── controllers/
│   │   │   └── messageController.js   # Message CRUD & health check logic
│   │   ├── middleware/
│   │   │   └── errorHandler.js        # 404 & global error handling
│   │   ├── models/
│   │   │   └── Message.js             # Mongoose schema with JSON transformations
│   │   ├── routes/
│   │   │   └── messageRoutes.js       # Express route mapping (/api/messages)
│   │   └── app.js                     # Express app setup, CORS, and logging
│   ├── server.js                      # HTTP server initialization
│   ├── package.json
│   ├── Dockerfile                     # Node.js Alpine container specification
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CyberCanvas.jsx        # Interactive constellation particle canvas
│   │   │   ├── HudTopbar.jsx          # Telemetry topbar, UTC clock, SFX toggle
│   │   │   ├── TransmitConsole.jsx    # Callsign & payload form + status HUD
│   │   │   ├── MessageFeed.jsx        # Transmission list, radar sweep, DEMO mode
│   │   │   └── MessageCard.jsx        # Cyberpunk transmission packet cards
│   │   ├── services/
│   │   │   └── api.js                 # API service layer
│   │   ├── utils/
│   │   │   └── cyberAudio.js          # Web Audio oscillator synthesizer
│   │   ├── App.jsx                    # Root application component
│   │   ├── main.jsx                   # Vite React DOM entry
│   │   └── index.css                  # Cyber-HUD tokens, animations, scrollbars
│   ├── index.html                     # HTML shell with Google Fonts preloads
│   ├── vite.config.js                 # Vite config with API dev proxy
│   ├── tailwind.config.js             # Theme tokens (cyan, purple, pink neon)
│   ├── postcss.config.js
│   ├── nginx.conf                     # Production Nginx reverse-proxy
│   ├── Dockerfile                     # Multi-stage build + Nginx Alpine
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── compose.yaml                       # Docker Compose specification
├── docker-compose.yml                 # Docker Compose alias
├── .env.example                       # Root environment variables sample
├── .gitignore
└── README.md
```

---

## 🎮 Features & UI Layout

1. **Telemetry Topbar**:
   - `SYS.NODE // 0x7F-ALPHA` node indicator with animated pulsing dot.
   - `PROTO: REST/JSON v3` protocol badge.
   - High-precision UTC clock with milliseconds (`00:00:00.000`).
   - Web Audio synthesizer toggle button (`SFX: ON / OFF`) controlling sound synthesis.
   - Quantum security link indicator.

2. **Cockpit Panel 1: Transmit Console (`BUFFER_01`)**:
   - `OPERATOR CALLSIGN` input (`id="user"`, required).
   - `TRANSMISSION PAYLOAD` input (`id="text"`, required).
   - Neon glowing `Send` button with chamfer clip-path and hover light streak.
   - Live status HUD (`id="status"`) reflecting connection states (`Connected to API`, `Message saved`, `Could not load messages`).
   - Diagnostic metadata: Network Route, Encryption, Buffer Latency, and Architecture.

3. **Cockpit Panel 2: Live Data Stream**:
   - Live packet counter badge (`X PACKETS`).
   - `⚡ DEMO` button: loads sample holographic transmissions for instant visual testing.
   - `SYNC` button: manually triggers buffer synchronization.
   - Message feed (`ul#messages`) with custom cyber scrollbars and hover glow.
   - Radar sweep empty-state animation when buffer has zero packets.
   - Dynamic user avatar generator with deterministic initials and gradient hashing.

4. **Pure Web Audio Synthesizer**:
   - Two-stage transmit chord on message dispatch.
   - Harmonized chime on incoming transmissions.
   - Low-frequency alert tone on connection drop or error.

---

## 🗄️ Data Model

### Mongoose `Message` Schema

```javascript
{
  user: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  text: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}
```

*Note: The document's `_id` is automatically projected as `id` in JSON serialization to maintain 100% contract compatibility with tests and clients.*

---

## 📡 REST API Specification

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | API status and overview | `200 OK` |
| `GET` | `/api/messages` | Retrieve all messages in chronological order | `200 OK`, `503 Unavailable` |
| `POST` | `/api/messages` | Transmit and persist a new message (`{ user, text }`) | `201 Created`, `400 Bad Request`, `503 Unavailable` |
| `DELETE` | `/api/messages/:id` | Delete a single message packet | `200 OK`, `404 Not Found` |
| `DELETE` | `/api/messages` | Clear transmission buffer | `200 OK` |
| `GET` | `/health/database` | Database connectivity diagnostics | `200 OK`, `503 Unavailable` |

---

## 🏃 Running the Application

### Option A: Running with Docker Compose (Recommended)

Start the entire three-tier stack (Frontend + Backend + MongoDB) with a single command:

```bash
docker compose up --build
```

Access points:
- **Frontend App**: `http://localhost:80`
- **Backend API**: `http://localhost:8080/api/messages`
- **Database Health**: `http://localhost:8080/health/database`

To stop:
```bash
docker compose down
```

---

### Option B: Running Locally (Development Mode)

#### 1. Start MongoDB
Ensure a MongoDB instance is running locally on port `27017`:
```bash
mongod
# or with docker:
docker run -d -p 27017:27017 --name chatapp-mongo mongo:7.0
```

#### 2. Start Backend API
```bash
cd backend
npm install
npm run dev
```
The backend will run at `http://localhost:5000`.

#### 3. Start Frontend App
```bash
cd frontend
npm install
npm run dev
```
The frontend will run at `http://localhost:5173` with Vite's hot-reloading proxy forwarding `/api` and `/health` requests to `http://localhost:5000`.

---

## 🔁 Continuous Integration & Deployment (CI/CD)

The application uses a **Decoupled Two-Pipeline Architecture** in Jenkins:

```
               [ Developer Push to GitHub ]
                             │
                             ▼
         ╔══════════════════════════════════════════╗
         ║          CI Pipeline (Jenkinsfile.ci)    ║
         ║  1. Checkout & Extract 12-char SHA tag   ║
         ║  2. Verify Node.js & Vite build          ║
         ║  3. Build & Test Docker images           ║
         ║  4. Push images to Azure ACR             ║
         ║  5. Trigger Downstream CD Job            ║
         ╚══════════════════════════════════════════╝
                             │
                     build job step with:
                     IMAGE_TAG = <commit-sha>
                     REGISTRY  = <acr-url>
                             │
                             ▼
         ╔══════════════════════════════════════════╗
         ║          CD Pipeline (Jenkinsfile.cd)    ║
         ║  1. Receive IMAGE_TAG parameter          ║
         ║  2. Transfer deploy/compose.yaml via SCP ║
         ║  3. Pull exact IMAGE_TAG from Azure ACR  ║
         ║  4. Zero-downtime container restart      ║
         ║  5. Health verification (HTTP & DB)      ║
         ╚══════════════════════════════════════════╝
```

### Pipeline Files:
- **`Jenkinsfile.ci`**: Handles code checkout, validation, multi-stage Docker builds, Azure ACR push, and downstream triggering.
- **`Jenkinsfile.cd`**: Parameterized deployment job. Can be triggered automatically by CI or manually in Jenkins with any specific `IMAGE_TAG` for instant rollbacks.
- **`Jenkinsfile`**: All-in-one pipeline option for single-job Jenkins configurations.

### How CI and CD Communicate:
1. **Dynamic Parameter Passing (`build job`)**:
   Upon successful ACR push, the CI pipeline executes:
   ```groovy
   build job: 'chatapp-cd-pipeline',
         parameters: [
             string(name: 'IMAGE_TAG', value: env.IMAGE_TAG),
             string(name: 'REGISTRY', value: env.REGISTRY)
         ],
         wait: true
   ```
2. **Decoupled Benefits**:
   - **Rollback Without Rebuild**: You can open `chatapp-cd-pipeline` in Jenkins, click **Build with Parameters**, input an older `IMAGE_TAG`, and deploy it immediately without rebuilding code.
   - **PR Testing**: Run CI checks on Pull Requests with `TRIGGER_CD=false` to test code without deploying to production.

