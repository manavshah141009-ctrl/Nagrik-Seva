# Nagrik Seva (नागरिक सेवा) 🇮🇳
### Indian Hyperlocal Civic Accountability & Grievance Redressal Portal

Nagrik Seva is a high-fidelity, interactive full-stack web application designed to bring radical transparency and direct accountability to municipal grievance redressal in Indian urban wards. Operating under the principles of the **Citizen Charter Act** and regional **Service Level Agreements (SLAs)**, Nagrik Seva empowers citizens (*Nagriks*) and public officials (*Adhikaris*) to track, validate, and resolve hyperlocal issues (such as pothole clusters, water pipeline bursts, blackout zones, and waste overflows) with absolute procedural integrity.

---

## 🌟 Key Features

### 1. Dual Persona Redressal Portals
- **Nagrik (Citizen Resident):** Access a personalized dashboard to report new civic grievances, validate existing reports in their neighborhood (increasing crowd-sourced urgency), view public accountability scoreboards, and browse the live public ledger.
- **Adhikari (Government Official):** Access a specialized administrative terminal mapped to department grids (e.g., Roads & Sidewalks, Utilities & Water, Electrical Grid, Solid Waste Management). Officials can update statuses, provide official comments, and manage SLA counters directly.

### 2. Live Geotagged Auditing & Integrity Stamp
- When citizens report an issue, the platform simulates a physical camera capture of the hazard.
- Utilizing HTML5 Canvas, the system dynamically stamps the uploaded evidence with a **Municipal Integrity Watermark** containing high-precision coordinate overlays (Ward-4, Latitude, Longitude) and absolute timestamp markers to prevent fraudulent reporting.

### 3. Citizen Charter SLA Timelines
Grievances are tracked against rigid, non-negotiable SLA deadlines based on urgency:
- **🔴 Critical (24 Hours):** Water main bursts, hazardous infrastructure leaks.
- **🟠 High (72 Hours):** Roads and sidewalk structural hazards.
- **🟡 Medium (7 Days):** Lighting outages, safety corridor electrical defects.
- **🟢 Low (14 Days):** Public recreational facility maintenance, weathered parks.

### 4. Gemini AI-Powered Public Escalation Engine
- If an official breaches the designated SLA window, the server automatically triggers an **SLA Breach Audit**.
- Integrated with the **Google GenAI SDK (`gemini-3.5-flash`)**, the engine generates a highly dense, authoritative, metrics-focused **Public Accountability Breach Dossier**. It calls out the responsible department lead, their official social handle, precise breach hours, and estimated regional citizen impact.

### 5. Simulated Public Accountability Ledger (Social Feed)
- Overdue issues are automatically published to a simulated, public, real-time social feed.
- This feed serves as an immutable public scoreboard of ward-level non-compliance, displaying citizen validations, engagement metrics (likes, shares, views), and officer response times to maintain ongoing public pressure.

### 6. Interactive GIS Map & Spatial Dashboard
- Includes a live-updating interactive geographic map plotting the exact coordinates of active grievances.
- Heatmaps and predictive spatial insights project potential seasonal failure zones (e.g., monsoon waterlogging risk or pothole density clusters) based on historic reports.

### 7. n8n Visual Workflow Simulator
- Visualizes the exact background automation blueprint executing the daily crons.
- Allows admins to run a dry-test in real-time, executing nodes sequentially: `Daily Cron Trigger` ➔ `DB Overdue Filter` ➔ `Gemini LLM Audit` ➔ `Social Outpost Webhook`.

---

## 🛠️ Tech Stack

### Frontend Architecture
- **React 18 & Vite:** High-performance single-page application bundling.
- **Tailwind CSS:** Modern, fluid, mobile-first responsive layout with custom themes (slate off-whites and deep administrative emerald and saffron accents).
- **Motion (Framer):** Smooth transitions, micro-interactions, layout shifting, and staggered list entrances.
- **Lucide React:** Uniform, clean, high-contrast outline iconography.

### Backend Infrastructure
- **Node.js & Express:** Custom server engine hosting unified API routing.
- **State Persistence:** Local filesystem state using robust JSON synchronization (`src/data/issues.json` and `src/data/social_feed.json`) with automated pre-seeding.
- **esbuild / tsx:** Fast transpilation and bundling of typescript server files bypassing ES module resolution limits.

### AI Integration
- **@google/genai SDK:** Leverages the advanced `gemini-3.5-flash` model for generating contextual, authoritative pre-escalation warnings and public breach reports.

---

## 🚦 How It Works: The SLA Audit Flow

```
[ Citizen Reports Issue ]
         │
         ▼
[ Live Geotagged Cam Validation ]
         │
         ▼
[ SLA Countdown Timer Starts ] ──( Resolved in SLA? )──► [ Archive & Scoreboard Points ]
         │
         ├─► Overdue warning sent privately (at 70% elapsed SLA time)
         │
         ▼ (SLA Breached)
[ Gemini AI SLA Audit triggered ]
         │
         ▼
[ Public Accountability Report Drafted ]
         │
         ▼
[ Appended & Broadcasted to Public Social Feed ]
```

---

## 💻 Local Development Setup

To run Nagrik Seva locally:

1. **Clone the project** and navigate to the directory.
2. **Install Dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment Variables:**
   Create a `.env` file at the root or duplicate `.env.example`:
   ```env
   GEMINI_API_KEY="YOUR_ACTUAL_GEMINI_API_KEY"
   APP_URL="http://localhost:3000"
   ```
4. **Boot Development Server:**
   ```bash
   npm run dev
   ```
   The dev server will boot on `http://localhost:3000`.

5. **Build for Production:**
   ```bash
   npm run build
   ```
   This will output the compiled static assets to `dist/` and compile the backend into a standalone CommonJS bundle at `dist/server.cjs`.

6. **Start Production Instance:**
   ```bash
   npm run start
   ```

---
*Nagrik Seva operates as an open-source civic initiative to bridge the gap between citizens and municipal administrators.*
