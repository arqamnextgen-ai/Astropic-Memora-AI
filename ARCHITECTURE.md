# ASTROPIC MEMORA AI — SYSTEM ARCHITECTURE

## 1. System Topology

```
+---------------------------------------------------------------------------------+
|                         PRESENTATION LAYER (apps/web)                           |
|                                                                                 |
|  +---------------------------------------------------------------------------+  |
|  |             Astropic Editorial Luxury Glassmorphism Interface             |  |
|  |     Bodoni Moda + Tenor Sans Typography | Crimson & Quantum Azure Accents  |  |
|  +---------------------------------------------------------------------------+  |
|                                      |                                          |
|  +-----------------------------------+---------------------------------------+  |
|  |                                   |                                       |  |
|  v                                   v                                       v  |
| [4D/5D Motion Engine]     [Scientific Video Loop]      [Interactive Studio Modules]
|  - Real-time 60FPS         - NASA Black Hole (WebM)     - Memory Vault & Timeline
|  - Relativistic Tensors    - Hopfield Neural Net (WebM) - 3D Brain & DNA Helix
|  - Holographic HUD Reticle - High-Res Neural Crystals   - Relativity & Black Holes
|  - Mouse 5D Parallax Drift - AfterEffects Compositor    - WCAG 2.2 AA Accessibility
+---------------------------------------------------------------------------------+
                                       |
                           HTTPS / WSS JSON APIs
                                       |
+---------------------------------------------------------------------------------+
|                        APPLICATION LAYER (services/api)                         |
|                                                                                 |
|  +-------------------+  +-------------------+  +-----------------------------+  |
|  |   Auth & RBAC     |  |   Memory Engine   |  |   Scientific Sim Engine     |  |
|  | - Session Tokens  |  | - Vector Embeddings| | - Lorentz Factor ($\gamma$)   |  |
|  | - Consent Vault   |  | - Semantic Graph  |  | - Schwarzschild Radius      |  |
|  | - Role Validation |  | - Provenance Logs |  | - Hodgkin-Huxley Dynamics   |  |
|  +-------------------+  +-------------------+  +-----------------------------+  |
|  +-------------------+  +-------------------+  +-----------------------------+  |
|  |  Memora AI Chat   |  |   Agentic Tools   |  |   Accessibility Gateway     |  |
|  | - 9 Context Modes |  | - Deterministic   |  | - Web Speech TTS Pipeline   |  |
|  | - Grounded Prompt |  | - Confirmation    |  | - AAC Communication Engine  |  |
|  +-------------------+  +-------------------+  +-----------------------------+  |
+---------------------------------------------------------------------------------+
                                       |
+---------------------------------------------------------------------------------+
|                          DATA & ENCRYPTION BOUNDARY                             |
|                                                                                 |
|  - PostgreSQL / Relational Data Model (Strict User Boundaries)                  |
|  - pgvector / Vector Space Indexing (No cross-user leakage)                     |
|  - Encrypted Object Store for Audio, Video, and Memory Documents                 |
|  - Zero-Trust Cryptographic Audit Logging (NIST FIPS 203 PQC Readiness)         |
+---------------------------------------------------------------------------------+
```

## 2. Directory Structure

```
ASTROPIC MEMORA AI/
├── apps/
│   └── web/                     # React 19 + TypeScript + Vite + Tailwind CSS
│       ├── public/
│       │   └── assets/          # Scientific video loops & generative 8K crystals
│       ├── src/
│       │   ├── components/      # UI components, 4D/5D motion canvas, modals, labs
│       │   ├── data/            # Validated scientific constants & catalog data
│       │   ├── types/           # Strongly typed domain models
│       │   ├── App.tsx          # Master application layout & routing
│       │   ├── index.css        # Astropic editorial typography & color tokens
│       │   └── main.tsx         # Application entrypoint
│       ├── package.json
│       ├── vite.config.ts
│       └── tsconfig.json
├── services/
│   └── api/                     # Python 3.10+ FastAPI backend
│       ├── main.py              # Application routers & middlewares
│       ├── physics.py           # Validated relativistic & gravitational physics
│       ├── neuroscience.py      # Neuron simulation & brain anatomy models
│       ├── memories.py          # Memory vault, graph & semantic search engine
│       ├── chat.py              # Multi-mode conversational agent
│       └── requirements.txt
├── tests/                       # Unit & integration verification tests
│   ├── test_relativity.py       # Validates Lorentz factor & Schwarzschild radius
│   ├── test_memories.py         # Validates access boundaries & provenance
│   └── test_accessibility.py    # Validates screen-reader & keyboard compliance
├── docs/                        # Complete technical & scientific documentation
├── PROJECT_STATUS.md
├── IMPLEMENTATION_PLAN.md
├── ARCHITECTURE.md
├── FEATURE_MATRIX.md
├── TECHNICAL_DECISIONS.md
├── SECURITY_PLAN.md
└── README.md
```
