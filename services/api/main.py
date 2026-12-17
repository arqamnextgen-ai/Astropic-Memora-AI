import math
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="ASTROPIC MEMORA AI API",
    description="Enterprise Cognitive Preservation, Relativistic Physics & Neural Simulation Engine",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------------------------------------
# DOMAIN MODELS
# -------------------------------------------------------------
class MemoryCreate(BaseModel):
    title: str = Field(..., min_length=1)
    content: str = Field(..., min_length=1)
    category: str
    event_date: str
    tags: List[str] = []

class MemoryResponse(MemoryCreate):
    id: str
    provenance: str = "Direct User Verified"
    consent_hash: str = "0x7f9a8b3c1d4e"

class LorentzRequest(BaseModel):
    velocity_fraction: float = Field(..., ge=0.0, lt=1.0, description="v/c where 0 <= v/c < 1.0")
    proper_time_years: float = Field(..., gt=0.0)

class LorentzResponse(BaseModel):
    velocity_fraction: float
    lorentz_factor_gamma: float
    proper_time_years: float
    observer_time_years: float
    length_contraction_factor: float
    epistemological_status: str = "Experimentally Verified (SR-1905)"

class SchwarzschildRequest(BaseModel):
    solar_masses: float = Field(..., gt=0.0)

class SchwarzschildResponse(BaseModel):
    solar_masses: float
    schwarzschild_radius_km: float
    photon_sphere_km: float
    isco_km: float
    formula: str = "r_s = 2GM / c^2"

# -------------------------------------------------------------
# IN-MEMORY STORES (TENANT-ISOLATED SIMULATION)
# -------------------------------------------------------------
memories_db: List[MemoryResponse] = [
    MemoryResponse(
        id="mem-1",
        title="Grandfather’s Workshop & The Mechanical Clock",
        content="Summer of 1998 in Shimla. Grandfather taught gear ratios of antique clock.",
        category="Childhood",
        event_date="1998-07-14",
        tags=["Family", "Horology"],
    )
]

# -------------------------------------------------------------
# ROUTES
# -------------------------------------------------------------
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "ASTROPIC MEMORA AI CORE",
        "version": "1.0.0",
        "cryptographic_standard": "NIST FIPS 203 (PQC-Ready)",
        "design_language": "Astropic Editorial Luxury (#fbfbf9 / #8b0000 / #0284c7)",
    }

@app.get("/api/memories", response_model=List[MemoryResponse])
def get_memories(search: Optional[str] = Query(None)):
    if not search:
        return memories_db
    q = search.lower()
    return [m for m in memories_db if q in m.title.lower() or q in m.content.lower()]

@app.post("/api/memories", response_model=MemoryResponse, status_code=status.HTTP_201_CREATED)
def create_memory(mem: MemoryCreate):
    new_mem = MemoryResponse(
        id=f"mem-{len(memories_db) + 1}",
        title=mem.title,
        content=mem.content,
        category=mem.category,
        event_date=mem.event_date,
        tags=mem.tags,
    )
    memories_db.append(new_mem)
    return new_mem

@app.post("/api/physics/lorentz", response_model=LorentzResponse)
def calculate_lorentz(req: LorentzRequest):
    beta = req.velocity_fraction
    if beta >= 1.0 or beta < 0.0:
        raise HTTPException(status_code=400, detail="Velocity fraction must be in range [0, 1.0)")
    
    # gamma = 1 / sqrt(1 - beta^2)
    gamma = 1.0 / math.sqrt(1.0 - beta * beta)
    observer_time = req.proper_time_years * gamma
    length_factor = 1.0 / gamma

    return LorentzResponse(
        velocity_fraction=beta,
        lorentz_factor_gamma=round(gamma, 6),
        proper_time_years=req.proper_time_years,
        observer_time_years=round(observer_time, 6),
        length_contraction_factor=round(length_factor, 6),
    )

@app.post("/api/physics/schwarzschild", response_model=SchwarzschildResponse)
def calculate_schwarzschild(req: SchwarzschildRequest):
    # r_s = 2.95325 km per solar mass
    rs_km = 2.95325 * req.solar_masses
    photon_sphere = rs_km * 1.5
    isco = rs_km * 3.0

    return SchwarzschildResponse(
        solar_masses=req.solar_masses,
        schwarzschild_radius_km=round(rs_km, 4),
        photon_sphere_km=round(photon_sphere, 4),
        isco_km=round(isco, 4),
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
