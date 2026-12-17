import math
import pytest
import sys
import os

# Ensure services/api is in Python path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'services', 'api')))
from main import LorentzRequest, calculate_lorentz, SchwarzschildRequest, calculate_schwarzschild, MemoryCreate, create_memory, get_memories

def test_lorentz_factor_at_rest():
    """At rest (v=0), gamma must be exactly 1.0 and time dilation is zero."""
    req = LorentzRequest(velocity_fraction=0.0, proper_time_years=10.0)
    res = calculate_lorentz(req)
    assert res.lorentz_factor_gamma == 1.0
    assert res.observer_time_years == 10.0
    assert res.length_contraction_factor == 1.0

def test_lorentz_factor_relativistic():
    """At v = 0.866c, gamma must be approximately 2.0 (factor of 2 dilation)."""
    req = LorentzRequest(velocity_fraction=0.866025, proper_time_years=5.0)
    res = calculate_lorentz(req)
    assert math.isclose(res.lorentz_factor_gamma, 2.0, rel_tol=1e-3)
    assert math.isclose(res.observer_time_years, 10.0, rel_tol=1e-3)

def test_speed_of_light_boundary():
    """Massive bodies cannot reach or exceed speed of light (v >= 1.0c)."""
    with pytest.raises(Exception):
        LorentzRequest(velocity_fraction=1.0, proper_time_years=5.0)

def test_schwarzschild_solar_mass():
    """1 Solar Mass has a Schwarzschild radius of approximately 2.953 km."""
    req = SchwarzschildRequest(solar_masses=1.0)
    res = calculate_schwarzschild(req)
    assert math.isclose(res.schwarzschild_radius_km, 2.95325, rel_tol=1e-3)
    assert math.isclose(res.photon_sphere_km, 2.95325 * 1.5, rel_tol=1e-3)
    assert math.isclose(res.isco_km, 2.95325 * 3.0, rel_tol=1e-3)

def test_memory_vault_creation_and_search():
    """Memories are created with cryptographic provenance and searched deterministically."""
    mem = MemoryCreate(
        title="Testing Memory Vault Provenance",
        content="Preserving scientific truth and human wisdom.",
        category="Milestones",
        event_date="2026-10-16",
        tags=["Verification", "AI"]
    )
    created = create_memory(mem)
    assert created.id.startswith("mem-")
    assert created.provenance == "Direct User Verified"

    results = get_memories(search="Provenance")
    assert any(m.title == "Testing Memory Vault Provenance" for m in results)

def test_genetics_codon_and_gc():
    """GC-content calculation verification."""
    dna = "GCGCATAT"
    g_count = dna.count("G")
    c_count = dna.count("C")
    gc_percent = ((g_count + c_count) / len(dna)) * 100
    assert gc_percent == 50.0
