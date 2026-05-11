from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from scipy.optimize import linprog

app = Flask(__name__)
CORS(app)

@app.route('/api/simplex', methods=['POST'])
def resolver_simplex():
    datos = request.json
    capital = float(datos.get('capital', 0))
    meta = datos.get('meta', 'emergencia')
    retiros = int(datos.get('retiros', 1))

    # TASAS (Función Objetivo a Maximizar)
    # x1(Rinde+), x2(Dinámico), x3(Crecer), x4(Beneficio), x5(Superior), x6(Previsor), x7(Platinum), x8(DPF)
    c = np.array([0.0375, 0.0891, 0.0675, 0.0579, 0.1906, 0.1957, 0.1195, 0.0460])
    c_opt = -c 

    A_ub = []
    b_ub = []
    
    # Restricción: Invertir exactamente el capital total (Igualdad)
    A_eq = [[1, 1, 1, 1, 1, 1, 1, 1]]
    b_eq = [capital]

    # Mensajes dinámicos (Fase 3)
    sugerencia_ventaja = ""
    restriccion_aplicada = ""

    # REGLAS DEL NEGOCIO (Fase 2)
    
    # 1. Lógica por Meta
    if meta == 'emergencia':
        # Mínimo 40% en Módulo A y 30% en Módulo B
        A_ub.append([-1, -1, 0, 0, 0, 0, 0, 0])
        b_ub.append(-0.40 * capital)
        A_ub.append([0, 0, -1, -1, 0, 0, 0, 0])
        b_ub.append(-0.30 * capital)
        sugerencia_ventaja = "Hemos detectado que buscas un Fondo de Emergencia. El Simplex priorizó los Módulos A y B para garantizar liquidez inmediata y estabilidad ante imprevistos."
        
    elif meta == 'crecimiento':
        # Obligar al Simplex a diversificar (Máximo 60% en C para no arriesgar todo, Mínimo 40% en C)
        A_ub.append([0, 0, 0, 0, 1, 1, 0, 0])
        b_ub.append(0.60 * capital)
        A_ub.append([0, 0, 0, 0, -1, -1, 0, 0])
        b_ub.append(-0.40 * capital)
        sugerencia_ventaja = f"Hemos detectado que buscas crecer rápido, por lo que hemos priorizado el Módulo C. Tu dinero crecerá agresivamente, asignando una gran parte a tasas superiores al 19%."
        
    elif meta == 'patrimonio':
        # Mínimo 50% en Módulo D (Patrimonial)
        A_ub.append([0, 0, 0, 0, 0, 0, -1, -1])
        b_ub.append(-0.50 * capital)
        sugerencia_ventaja = "Gestión de Capital Grande activa. Hemos priorizado el Módulo D (Fondo Platinum y DPF) para proteger tu patrimonio con tasas fijas y estables a largo plazo."

    # 2. Lógica por Retiros (Liquidez)
    if retiros >= 10: # Frecuente
        # Forzar liquidez en Módulo A y B
        A_ub.append([-1, -1, -1, -1, 0, 0, 0, 0])
        b_ub.append(-0.30 * capital)
        restriccion_aplicada = f"Para cumplir con tu alta frecuencia de retiros mensuales, el modelo matemático movió obligatoriamente el 30% del capital a los Módulos A y B (Cuentas de Uso Diario y Estratégicas)."
    elif retiros == 2: # Ocasional
        A_ub.append([-1, -1, 0, 0, 0, 0, 0, 0])
        b_ub.append(-0.15 * capital)
        restriccion_aplicada = "Se aplicó una restricción moderada de liquidez (15% en Módulo A) para permitirte hasta 2 retiros al mes sin penalización."
    else:
        restriccion_aplicada = "Al elegir 'Ahorro puro' (0 retiros), el Simplex eliminó las restricciones de liquidez diaria, dándole libertad total al algoritmo para buscar la máxima rentabilidad."

    # 3. Lógica de Capital para Módulo D
    limites = [(0, None) for _ in range(8)]
    if capital < 10000:
        limites[6] = (0, 0) # Bloquea Platinum
        limites[7] = (0, 0) # Bloquea DPF
        if meta == 'patrimonio':
            restriccion_aplicada += " Nota: Como el capital es menor a Bs 10,000, el Módulo D fue bloqueado por políticas del banco."

    # RESOLVER SIMPLEX
    resultado = linprog(c_opt, A_ub=A_ub, b_ub=b_ub, A_eq=A_eq, b_eq=b_eq, bounds=limites, method='highs')

    if resultado.success:
        distribucion = np.round(resultado.x, 2)
        ganancia_maxima = round(-resultado.fun, 2)
        
        # Estructurar la tabla detallada (Fase 2)
        productos_info = [
            {"modulo": "Módulo A", "nombre": "Cuenta Rinde+", "tasa": "3.75%", "rol": "Liquidez Absoluta"},
            {"modulo": "Módulo A", "nombre": "Fondo Dinámico", "tasa": "8.91%", "rol": "Motor de Liquidez"},
            {"modulo": "Módulo B", "nombre": "Fondo Crecer", "tasa": "6.75%", "rol": "Equilibrio Perfecto"},
            {"modulo": "Módulo B", "nombre": "Fondo +Beneficio", "tasa": "5.79%", "rol": "Estabilidad"},
            {"modulo": "Módulo C", "nombre": "Fondo Superior", "tasa": "19.06%", "rol": "Crecimiento Rápido"},
            {"modulo": "Módulo C", "nombre": "Fondo Previsor", "tasa": "19.57%", "rol": "Rentabilidad Máxima"},
            {"modulo": "Módulo D", "nombre": "Fondo Platinum", "tasa": "11.95%", "rol": "Patrimonial"},
            {"modulo": "Módulo D", "nombre": "DPF Digital", "tasa": "4.60%", "rol": "Tasa Fija Garantizada"}
        ]

        detalles_finales = []
        for i in range(8):
            if distribucion[i] > 0: # Solo enviamos los que recibieron dinero
                item = productos_info[i].copy()
                item["monto"] = distribucion[i]
                detalles_finales.append(item)

        return jsonify({
            "status": "exito",
            "ganancia_anual": ganancia_maxima,
            "sugerencia_ventaja": sugerencia_ventaja,
            "restriccion_aplicada": restriccion_aplicada,
            "detalles": detalles_finales
        })
    else:
        return jsonify({"status": "error", "mensaje": "El modelo no encontró una solución factible."}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)