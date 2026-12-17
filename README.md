# Astropic Memora AI

> **Your Memories. Your Legacy. Beyond Time.**

Astropic Memora AI is an integrated personal memory vault, digital legacy preservation system, multi-mode AI workspace, and interactive scientific simulation platform built with an editorial luxury interface and a 60 FPS 4D/5D procedural motion compositor.

---

## Key Capabilities

### Core Intelligence, Memory & Legacy
- **4D/5D Motion Background Compositor** (`MotionBackgroundCompositor.tsx`): Real-time 60 FPS Canvas compositor layered with scientific video loops (`spacetime_blackhole_loop.webm`, `neural_network_loop.webm`) and high-resolution generative crystal visuals (`memora_neural_vault.jpg`, `memora_spacetime_cosmos.jpg`), supporting interactive mode switching, warp speed controls, tensor overlays, and 5D mouse parallax.
- **Personal Memory Vault** (`MemoryVaultSection.tsx`): Memory CRUD, search and category filtering, chronological timeline navigation, and semantic relationship exploration with provenance and consent metadata.
- **Digital Legacy Preservation** (`DigitalLegacySection.tsx`): Verifiable consent policies and grounded legacy preservation workflows designed to avoid fabricating personal records.
- **9-Mode Memora AI Chatbot** (`ChatbotSection.tsx`): Context-switched conversational interface across `General`, `Memory Vault`, `Digital Legacy`, `Scientific Sim`, `Research Library`, `Personal Agent`, `Accessibility`, `Cognitive Learning`, and `Emotional Reflection` modes.
- **Personal AI Agent** (`PersonalAgentSection.tsx`): Deterministic tool orchestration with explicit user confirmation gates for consequential actions.

### Scientific & Educational Laboratories
- **Human Brain & Neuroscience Lab** (`NeuroscienceLabSection.tsx`): Interactive cortical/anatomical brain exploration and Hodgkin-Huxley / neuron membrane dynamics simulation.
- **Genetics & DNA Explorer** (`GeneticsLabSection.tsx`): Interactive double-helix explorer with GC-content calculation, transcription, and codon translation.
- **Relativity & Spacetime Simulator** (`RelativitySpacetimeSection.tsx`):
  - **Special Relativity**: Lorentz factor ($\gamma = 1 / \sqrt{1 - v^2/c^2}$), time dilation, and length contraction.
  - **Black Hole Physics**: Schwarzschild radius ($r_s = 2GM/c^2$), photon sphere ($1.5\,r_s$), and ISCO ($3.0\,r_s$).
  - **Theoretical Spacetime**: Clearly labeled conceptual models (e.g., Morris-Thorne metric).
- **3D/4D/5D Simulation Studio** (`Studio4DSection.tsx`): Real-time 4D Tesseract (hypercube) perspective projection and multi-dimensional phase-space visualization.
- **Research Library** (`ResearchLibrarySection.tsx`): Structured scientific references and epistemological classification separating empirically proven science, theoretical mathematics, and speculative concepts.

### Accessibility (WCAG 2.2 AA)
- **Accessibility Center** (`AccessibilityCenterSection.tsx`): Screen-reader ARIA support, Web Speech API text-to-speech, high-contrast modes, scalable typography, and AAC communication boards.

---

## Architecture & Tech Stack

| Layer | Technology | Location |
| :--- | :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons | `apps/web` |
| **Backend API** | Python 3.10+, FastAPI, Pydantic v2, Uvicorn | `services/api` |
| **Verification** | Pytest unit & contract tests | `tests/` |

### Repository Structure

```text
ASTROPIC MEMORA AI/
├── apps/
│   └── web/                          # React 19 + TypeScript + Vite frontend
│       ├── public/assets/            # Scientific WebM loops & high-res visuals
│       ├── src/
│       │   ├── components/           # UI sections, 4D/5D compositor, labs, modals
│       │   ├── App.tsx               # Main application shell & tab router
│       │   ├── index.css             # Editorial typography & design tokens
│       │   └── main.tsx              # React entrypoint
│       ├── index.html
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
├── services/
│   └── api/                          # FastAPI backend service
│       ├── main.py                   # API routes, domain schemas & physics math
│       └── requirements.txt
├── tests/
│   └── test_physics_and_memory.py    # Automated tests for physics, memory & DNA
├── ARCHITECTURE.md                   # System topology & data boundary overview
├── FEATURE_MATRIX.md                 # Feature inventory & epistemological status
├── IMPLEMENTATION_PLAN.md            # Phased rollout checklist
├── PROJECT_STATUS.md                 # Phase-by-phase progress summary
├── SECURITY_PLAN.md                  # Zero-trust & privacy architecture notes
└── TECHNICAL_DECISIONS.md            # Architecture Decision Records (ADR-001..004)
```

---

## Getting Started

### Prerequisites
- **Node.js** 20+ and **npm**
- **Python** 3.10+ and **pip**

### 1. Run the Frontend (`apps/web`)

```bash
cd apps/web
npm install
npm run dev
```

The Vite development server starts on `http://localhost:5176` (configured in `apps/web/vite.config.ts`).

To create a production build:

```bash
cd apps/web
npm run build
```

### 2. Run the Backend API (`services/api`)

```bash
cd services/api
python -m venv .venv
# Activate virtual environment:
# Windows (PowerShell): .\.venv\Scripts\Activate.ps1
# macOS/Linux:          source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```

Interactive OpenAPI documentation is available at `http://127.0.0.1:8000/docs` once the server is running.

### 3. Run Automated Tests

From the repository root (with Python dependencies from `services/api/requirements.txt` installed):

```bash
pytest -v
```

---

## Backend API Endpoints

Defined in `services/api/main.py`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check and cryptographic/design metadata |
| `GET` | `/api/memories` | List memories with optional `?search=` query filter |
| `POST` | `/api/memories` | Create a memory record with provenance and consent hash |
| `POST` | `/api/physics/lorentz` | Compute Lorentz factor $\gamma$, observer time dilation, and length contraction |
| `POST` | `/api/physics/schwarzschild` | Compute Schwarzschild radius ($r_s$), photon sphere, and ISCO from solar masses |

---

## Security & Environment Configuration

- Local `.env` files (`.env`, `.env.*`) are intentionally excluded via `.gitignore` and must never be committed to version control.
- See [SECURITY_PLAN.md](SECURITY_PLAN.md) for the platform's data isolation, consent verification, and zero-trust security specifications.

---

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — System topology and layer separation
- [FEATURE_MATRIX.md](FEATURE_MATRIX.md) — Feature matrix and epistemological classifications
- [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) — Development principles and phased milestones
- [PROJECT_STATUS.md](PROJECT_STATUS.md) — Current project status tracker
- [SECURITY_PLAN.md](SECURITY_PLAN.md) — Privacy, isolation, and WCAG 2.2 AA compliance plan
- [TECHNICAL_DECISIONS.md](TECHNICAL_DECISIONS.md) — Architectural Decision Records (ADRs)
