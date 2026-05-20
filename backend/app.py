from flask import Flask, request, jsonify
from flask_cors import CORS
from scipy.optimize import milp, LinearConstraint, Bounds
import numpy as np

app = Flask(__name__)
CORS(app)

# ─────────────────────────────────────────────────────────────────────────────
# DATOS DE LOS PRODUCTOS (paquetes enteros)
# ─────────────────────────────────────────────────────────────────────────────
PRODUCTOS = [
    {
        "id": "x1",
        "nombre": "Dinámico",
        "costo_paquete": 500,
        "ganancia_paquete": 45,
        "tasa": "9%",
        "retiros": "Ilimitados",
        "descripcion": "Cuenta de alta liquidez con retiros ilimitados."
    },
    {
        "id": "x2",
        "nombre": "Crecer",
        "costo_paquete": 1000,
        "ganancia_paquete": 70,
        "tasa": "7%",
        "retiros": "20 por mes",
        "descripcion": "Equilibrio entre rendimiento y accesibilidad."
    },
    {
        "id": "x3",
        "nombre": "+Beneficio",
        "costo_paquete": 1000,
        "ganancia_paquete": 60,
        "tasa": "6%",
        "retiros": "4 por mes",
        "descripcion": "Producto estable con rendimiento moderado."
    },
    {
        "id": "x4",
        "nombre": "Superior",
        "costo_paquete": 1000,
        "ganancia_paquete": 190,
        "tasa": "19%",
        "retiros": "4 por mes",
        "descripcion": "Alto rendimiento con acceso controlado."
    },
    {
        "id": "x5",
        "nombre": "Previsor",
        "costo_paquete": 1000,
        "ganancia_paquete": 200,
        "tasa": "20%",
        "retiros": "4 por mes",
        "descripcion": "Máxima rentabilidad del portafolio."
    },
    {
        "id": "x6",
        "nombre": "Platinum",
        "costo_paquete": 10000,
        "ganancia_paquete": 1200,
        "tasa": "12%",
        "retiros": "No especificados",
        "descripcion": "Producto premium de alto valor patrimonial."
    },
]

# ─────────────────────────────────────────────────────────────────────────────
# ENDPOINT PRINCIPAL
# ─────────────────────────────────────────────────────────────────────────────
@app.route('/api/simplex', methods=['POST'])
def resolver_simplex():
    datos = request.json

    # ── Lectura y validación de entradas ──────────────────────────────────────
    try:
        capital = float(datos.get('capital', 0))
        liquidez = float(datos.get('liquidez', 0))
    except (TypeError, ValueError):
        return jsonify({"status": "error", "mensaje": "Los valores de capital y liquidez deben ser numéricos."}), 400

    if capital <= 0:
        return jsonify({"status": "error", "mensaje": "El capital disponible debe ser mayor que 0."}), 400

    if liquidez < 0:
        return jsonify({"status": "error", "mensaje": "La liquidez mínima no puede ser negativa."}), 400

    if liquidez > capital:
        return jsonify({
            "status": "infactible",
            "mensaje": (
                f"No existe solución factible: la liquidez mínima requerida "
                f"(Bs. {liquidez:,.0f}) es mayor que el capital disponible "
                f"(Bs. {capital:,.0f}). Ajusta los valores e intenta de nuevo."
            )
        }), 200

    # ── Modelo de Programación Entera Mixta (MIP) ─────────────────────────────
    # Variables: X1..X6  (enteras, ≥ 0)
    # Función objetivo: Maximizar Z = 45X1 + 70X2 + 60X3 + 190X4 + 200X5 + 1200X6
    # scipy.optimize.milp minimiza, por eso negamos los coeficientes.

    costos    = np.array([p["costo_paquete"]    for p in PRODUCTOS], dtype=float)
    ganancias = np.array([p["ganancia_paquete"] for p in PRODUCTOS], dtype=float)

    c_obj = -ganancias  # negamos para maximizar

    # ── Restricciones lineales ────────────────────────────────────────────────
    # 1) Capital:   500X1 + 1000X2 + 1000X3 + 1000X4 + 1000X5 + 10000X6 ≤ C
    # 2) Liquidez:  500X1 + 1000X2 ≥ L   →  -500X1 - 1000X2 ≤ -L
    # 3) Platinum:  X6 ≤ 1

    A = np.array([
        [ 500, 1000, 1000, 1000, 1000, 10000],   # capital
        [-500, -1000,   0,    0,    0,     0],    # liquidez (negada)
        [   0,    0,    0,    0,    0,     1],    # platinum
    ], dtype=float)

    b_lower = np.array([-np.inf, -np.inf, -np.inf])
    b_upper = np.array([capital, -liquidez, 1.0])

    constraints = LinearConstraint(A, b_lower, b_upper)

    # ── Límites de variables (≥ 0, sin cota superior) ────────────────────────
    bounds = Bounds(lb=np.zeros(6), ub=np.full(6, np.inf))

    # ── Integrality: 1 = variable entera ─────────────────────────────────────
    integrality = np.ones(6)

    resultado = milp(
        c=c_obj,
        constraints=constraints,
        integrality=integrality,
        bounds=bounds
    )

    # ── Verificar factibilidad ────────────────────────────────────────────────
    if not resultado.success:
        return jsonify({
            "status": "infactible",
            "mensaje": (
                "El modelo no encontró una solución factible con los datos ingresados. "
                "Verifica que el capital sea suficiente para cumplir la liquidez mínima."
            )
        }), 200

    # ── Extraer solución ──────────────────────────────────────────────────────
    paquetes = np.round(resultado.x).astype(int)  # garantizar enteros
    ganancia_maxima = int(round(-resultado.fun))

    capital_utilizado = int(np.dot(costos, paquetes))
    capital_sobrante  = int(capital) - capital_utilizado
    liquidez_obtenida = int(paquetes[0] * 500 + paquetes[1] * 1000)

    # ── Construir detalle por producto ────────────────────────────────────────
    detalles = []
    for i, prod in enumerate(PRODUCTOS):
        detalles.append({
            "nombre":           prod["nombre"],
            "tasa":             prod["tasa"],
            "retiros":          prod["retiros"],
            "costo_paquete":    prod["costo_paquete"],
            "ganancia_paquete": prod["ganancia_paquete"],
            "paquetes":         int(paquetes[i]),
            "capital_invertido": int(paquetes[i] * prod["costo_paquete"]),
            "ganancia_producto": int(paquetes[i] * prod["ganancia_paquete"]),
        })

    # ── Generar conclusión académica ──────────────────────────────────────────
    productos_activos = [d for d in detalles if d["paquetes"] > 0]
    nombres_activos   = [d["nombre"] for d in productos_activos]

    if len(nombres_activos) == 0:
        conclusion = "El algoritmo no asignó paquetes. Revisa los parámetros ingresados."
    elif len(nombres_activos) == 1:
        p = productos_activos[0]
        conclusion = (
            f"El algoritmo Simplex seleccionó únicamente el producto {p['nombre']} "
            f"con {p['paquetes']} paquete(s), ya que ofrece la mayor ganancia por unidad "
            f"de capital dentro de las restricciones establecidas."
        )
    else:
        # Identificar el producto de liquidez y el de mayor ganancia
        prod_liquidez = next((d for d in productos_activos if d["nombre"] in ["Dinámico", "Crecer"]), None)
        prod_max      = max(productos_activos, key=lambda d: d["ganancia_paquete"])

        if prod_liquidez and prod_liquidez["nombre"] != prod_max["nombre"]:
            conclusion = (
                f"El modelo asignó {prod_liquidez['paquetes']} paquete(s) de "
                f"{prod_liquidez['nombre']} para satisfacer la liquidez mínima requerida "
                f"de Bs. {liquidez:,.0f}, y destinó el capital restante a "
                f"{prod_max['paquetes']} paquete(s) de {prod_max['nombre']} "
                f"(tasa {prod_max['tasa']}), que ofrece la mayor ganancia por paquete "
                f"(Bs. {prod_max['ganancia_paquete']}). "
                f"Esta combinación maximiza Z = Bs. {ganancia_maxima:,} cumpliendo "
                f"todas las restricciones del modelo."
            )
        else:
            nombres_str = ", ".join(nombres_activos)
            conclusion = (
                f"El algoritmo distribuyó el capital entre los productos: {nombres_str}. "
                f"Esta combinación maximiza la ganancia total a Bs. {ganancia_maxima:,} "
                f"respetando el capital disponible, la liquidez mínima y la restricción "
                f"de un solo paquete Platinum."
            )

    return jsonify({
        "status": "exito",
        "capital_disponible":  int(capital),
        "capital_utilizado":   capital_utilizado,
        "capital_sobrante":    capital_sobrante,
        "liquidez_requerida":  int(liquidez),
        "liquidez_obtenida":   liquidez_obtenida,
        "ganancia_maxima":     ganancia_maxima,
        "detalles":            detalles,
        "conclusion":          conclusion,
    })


if __name__ == '__main__':
    app.run(debug=True, port=5000)
