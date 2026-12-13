"""Genera curvas sintéticas con PK-Bayes. Uso en README. No lee historias clínicas."""
import json
from datetime import datetime, timedelta
from math import isfinite
from pathlib import Path

from backend_api.model_registry import compute_auc24_steady_state, get_model
from bayes.map_bayes import estimate_individual_parameters

START = datetime(2026, 1, 1, 8)
TIMES = [i / 2 for i in range(97)]
BASE = dict(age=60, biological_sex="male", weight=75, creatinine=1.0)
REGIMENS = {
    "vanco": ("vancomycin", "thomson2009_2c", "creatinine", [0.8, 1, 1.6], [500, 750, 1000, 1250]),
    "feni": ("phenytoin", "winter_mm", "weight", [60, 75, 90], [75, 100, 125, 150]),
    "valpro": ("valproate", "literature_1c", "weight", [60, 75, 90], [250, 375, 500, 750]),
}


def stamp(hour):
    return (START + timedelta(hours=hour)).isoformat()


def history(drug, amount, interval):
    route = (dict(route="iv_infusion", actual_infusion_duration_mins=60)
             if drug == "vanco" else dict(route="oral"))
    return [dict(administered_at=stamp(h), actual_dose_mg=amount, **route)
            for h in range(0, 48, interval)]


def curve(model, doses, parameters):
    values = model.simulate_concentration(doses, parameters, TIMES)
    assert len(values) == len(TIMES) and all(isfinite(x) and x >= 0 for x in values)
    return [round(float(v), 3) for v in values]


def example():
    model = get_model("vancomycin", "thomson2009_2c")
    doses = history("vanco", 1000, 12)
    # Se ajusta con las tres dosis previas a la muestra. La cuarta solo se proyecta.
    result = {"hour": 35.5, "sample": 15}
    sample = dict(measured_at=stamp(result["hour"]), value=result["sample"])
    for stage, levels in (("prior", []), ("map", [sample])):
        fit = estimate_individual_parameters(model, BASE, doses[:3], levels)
        assert fit["success"]
        params = fit["estimated_parameters"]
        auc = compute_auc24_steady_state(model, doses[:3], params, 48)
        assert auc["basis"] == "steady_state" and auc["interval_h"] == 12
        result[stage] = dict(auc=round(auc["auc24"]), cl=round(params["CL"], 2),
                             curve=curve(model, doses, params))
    return result


def population():
    data = {}
    for drug, (name, variant, field, profiles, amounts) in REGIMENS.items():
        model = get_model(name, variant)
        curves = {}
        for value in profiles:
            cov = {**BASE, field: value, "albumin": 4.5 if drug == "feni" else 4.0}
            params = model.get_default_parameters(cov)
            for amount in amounts:
                for interval in (8, 12, 24):
                    doses = history(drug, amount, interval)
                    curves[f"{value}/{amount}/{interval}"] = curve(model, doses, params)
        data[drug] = dict(profiles=profiles, amounts=amounts, curves=curves)
    return data


if __name__ == "__main__":
    data = {"example": example(), "population": population()}
    assert data["example"]["prior"]["curve"] == data["population"]["vanco"]["curves"]["1/1000/12"]
    js = json.dumps(data, separators=(",", ":"), allow_nan=False)
    output = Path(__file__).resolve().parents[1] / "assets/js/demostracion.js"
    output.write_text("// Generado por tools/generar-demostracion.py con PK-Bayes 2f5166d.\n"
                      + "window.PK_DEMO = " + js + ";\n", encoding="utf-8")
