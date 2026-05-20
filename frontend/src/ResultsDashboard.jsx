import GraficasResultados from './GraficasResultados';

// ── Componentes auxiliares ────────────────────────────────────────────────

function Header() {
  return (
    <header className="bg-surface border-b border-outline-variant shadow-sm sticky top-0 z-50">
      <div className="flex justify-between items-center max-w-[1120px] mx-auto px-margin-mobile md:px-gutter w-full h-16">
        <div className="text-xl md:text-2xl font-bold text-primary">
          Asesor Financiero Robótico
        </div>
      </div>
    </header>
  );
}

function Th({ children }) {
  return (
    <th className="px-5 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
      {children}
    </th>
  );
}

function KpiCard({ icon, label, value, accent = 'primary', highlight = false }) {
  const color = { primary: 'text-primary', secondary: 'text-secondary', error: 'text-red-600' }[accent];
  return (
    <div className={`bg-surface-container-lowest border border-[#D7C8A0] rounded-xl p-unit-md flex flex-col gap-1 shadow-sm ${highlight ? 'border-t-4 border-t-secondary' : ''}`}>
      <span className={`material-symbols-outlined text-[28px] ${color}`}>{icon}</span>
      <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider leading-tight">{label}</span>
      <span className={`text-lg font-bold ${color} leading-tight`}>{value}</span>
    </div>
  );
}

function VerificacionCard({ titulo, formula, cumple, detalle }) {
  return (
    <div className={`rounded-xl p-unit-md border flex flex-col gap-2 ${cumple ? 'bg-surface-container-low border-secondary' : 'bg-tertiary-fixed border-tertiary-container'}`}>
      <div className="flex items-center gap-2">
        <span className={`material-symbols-outlined text-[22px] ${cumple ? 'text-secondary' : 'text-on-tertiary-fixed-variant'}`}
          style={{ fontVariationSettings: "'FILL' 1" }}>
          {cumple ? 'check_circle' : 'cancel'}
        </span>
        <span className={`font-bold text-sm ${cumple ? 'text-primary' : 'text-on-tertiary-fixed-variant'}`}>{titulo}</span>
      </div>
      <p className="font-mono text-sm font-bold text-on-surface">{formula}</p>
      <p className="text-xs text-on-surface-variant">{detalle}</p>
    </div>
  );
}

// ── Dashboard principal ───────────────────────────────────────────────────

export default function ResultsDashboard({ resultados, onRestart }) {
  if (!resultados) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl text-primary font-bold">
        Calculando Simplex...
      </div>
    );
  }

  // ── Caso infactible ──────────────────────────────────────────────────────
  if (resultados.status === 'infactible') {
    return (
      <div className="bg-background min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center px-margin-mobile py-unit-xl">
          <div className="max-w-xl w-full text-center space-y-unit-lg">
            <div className="w-20 h-20 rounded-full bg-tertiary-fixed flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-[48px] text-on-tertiary-fixed-variant">block</span>
            </div>
            <h1 className="text-3xl font-bold text-primary">Sin solución factible</h1>
            <p className="text-lg text-on-surface-variant bg-surface-container-lowest border border-[#D7C8A0] rounded-xl p-unit-lg">
              No existe una solución factible con los datos ingresados.
            </p>
            <p className="text-base text-on-surface-variant">{resultados.mensaje}</p>
            <button onClick={onRestart}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-lg font-bold hover:bg-secondary transition-all">
              <span className="material-symbols-outlined">restart_alt</span>
              Volver a intentar
            </button>
          </div>
        </main>
      </div>
    );
  }

  // ── Solución óptima ──────────────────────────────────────────────────────
  const {
    capital_disponible, capital_utilizado, capital_sobrante,
    liquidez_requerida, liquidez_obtenida, ganancia_maxima,
    detalles, conclusion,
  } = resultados;

  // Texto de interpretación final
  const productosActivos = detalles.filter((d) => d.paquetes > 0);
  const prodMaxGanancia  = productosActivos.length
    ? productosActivos.reduce((a, b) => a.ganancia_paquete > b.ganancia_paquete ? a : b)
    : null;
  const prodLiquidez     = productosActivos.find((d) => ['Dinámico', 'Crecer'].includes(d.nombre));

  const interpretacion = prodMaxGanancia
    ? `El modelo seleccionó los paquetes que permiten maximizar la ganancia aproximada ` +
      `respetando el capital disponible (Bs. ${capital_disponible.toLocaleString()}) y la liquidez ` +
      `mínima requerida (Bs. ${liquidez_requerida.toLocaleString()}). ` +
      (prodLiquidez && prodLiquidez.nombre !== prodMaxGanancia.nombre
        ? `El producto ${prodMaxGanancia.nombre} (tasa ${prodMaxGanancia.tasa}) fue priorizado por ofrecer ` +
          `la mayor ganancia por paquete (Bs. ${prodMaxGanancia.ganancia_paquete.toLocaleString()}), ` +
          `mientras que ${prodLiquidez.nombre} se utilizó para cumplir la restricción de liquidez ` +
          `con ${prodLiquidez.paquetes} paquete(s). `
        : `Los productos con mayor ganancia fueron priorizados por el algoritmo. `) +
      `Las variables resultantes son enteras y no negativas, y ninguna restricción del modelo fue violada.`
    : 'El modelo no asignó paquetes. Revisa los parámetros ingresados.';

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      <Header />

      <main className="max-w-[1120px] mx-auto px-margin-mobile md:px-gutter py-unit-lg space-y-unit-lg w-full flex-grow">

        {/* ── Título ──────────────────────────────────────────────────── */}
        <section className="text-center md:text-left space-y-unit-sm pt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">
            Solución Óptima del Modelo Simplex
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl">
            Resultado del modelo de programación entera mixta (MIP) — periodo de 30 días — BMSC.
          </p>
        </section>

        {/* ── 1. RESUMEN GENERAL (KPI cards) ──────────────────────────── */}
        <section>
          <h2 className="text-xl font-bold text-primary mb-unit-md flex items-center gap-2">
            <span className="material-symbols-outlined text-[22px]">summarize</span>
            Resumen general
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter">
            <KpiCard icon="savings"               label="Capital disponible"   value={`Bs. ${capital_disponible.toLocaleString()}`}  accent="primary" />
            <KpiCard icon="payments"              label="Capital utilizado"    value={`Bs. ${capital_utilizado.toLocaleString()}`}   accent="secondary" />
            <KpiCard icon="account_balance_wallet" label="Capital sobrante"    value={`Bs. ${capital_sobrante.toLocaleString()}`}    accent={capital_sobrante > 0 ? 'secondary' : 'primary'} />
            <KpiCard icon="water_drop"            label="Liquidez requerida"   value={`Bs. ${liquidez_requerida.toLocaleString()}`}  accent="primary" />
            <KpiCard icon="check_circle"          label="Liquidez obtenida"    value={`Bs. ${liquidez_obtenida.toLocaleString()}`}   accent={liquidez_obtenida >= liquidez_requerida ? 'secondary' : 'error'} />
            <KpiCard icon="trending_up"           label="Ganancia máxima aprox." value={`Bs. ${ganancia_maxima.toLocaleString()}`}  accent="secondary" highlight />
          </div>
        </section>

        {/* ── 2. TABLA DE PRODUCTOS ────────────────────────────────────── */}
        <section className="bg-surface-container-lowest border border-[#D7C8A0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-unit-md bg-surface-container-low border-b border-[#D7C8A0] flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">table_chart</span>
            <h2 className="text-xl font-bold text-primary">Tabla de productos</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container border-b border-outline-variant">
                  <Th>Producto</Th>
                  <Th>Tasa aprox.</Th>
                  <Th>Retiros</Th>
                  <Th>Costo / paquete</Th>
                  <Th>Ganancia / paquete</Th>
                  <Th>Paquetes (Xᵢ)</Th>
                  <Th>Capital invertido</Th>
                  <Th>Ganancia aprox.</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {detalles.map((prod, i) => (
                  <tr key={i} className={`transition-colors ${prod.paquetes > 0 ? 'bg-surface-container-low hover:bg-surface-container' : 'hover:bg-surface-container-low opacity-50'}`}>
                    <td className="px-5 py-4 font-semibold text-primary">{prod.nombre}</td>
                    <td className="px-5 py-4 font-bold text-secondary">{prod.tasa}</td>
                    <td className="px-5 py-4 text-on-surface-variant text-sm">{prod.retiros}</td>
                    <td className="px-5 py-4 text-on-surface">Bs. {prod.costo_paquete.toLocaleString()}</td>
                    <td className="px-5 py-4 text-on-surface">Bs. {prod.ganancia_paquete.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${prod.paquetes > 0 ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container text-on-surface-variant'}`}>
                        {prod.paquetes}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-medium text-on-surface">
                      {prod.capital_invertido > 0 ? `Bs. ${prod.capital_invertido.toLocaleString()}` : '—'}
                    </td>
                    <td className="px-5 py-4 font-bold text-primary">
                      {prod.ganancia_producto > 0 ? `Bs. ${prod.ganancia_producto.toLocaleString()}` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-surface-container border-t-2 border-primary">
                  <td colSpan={6} className="px-5 py-4 font-bold text-primary text-right">TOTALES</td>
                  <td className="px-5 py-4 font-bold text-primary">Bs. {capital_utilizado.toLocaleString()}</td>
                  <td className="px-5 py-4 font-bold text-secondary text-lg">Bs. {ganancia_maxima.toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        {/* ── Verificación de restricciones ────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <VerificacionCard titulo="Restricción de Capital"
            formula={`${capital_utilizado.toLocaleString()} ≤ ${capital_disponible.toLocaleString()}`}
            cumple={capital_utilizado <= capital_disponible}
            detalle={`Capital sobrante: Bs. ${capital_sobrante.toLocaleString()}`} />
          <VerificacionCard titulo="Restricción de Liquidez"
            formula={`${liquidez_obtenida.toLocaleString()} ≥ ${liquidez_requerida.toLocaleString()}`}
            cumple={liquidez_obtenida >= liquidez_requerida}
            detalle={`Liquidez obtenida: Bs. ${liquidez_obtenida.toLocaleString()}`} />
          <VerificacionCard titulo="Restricción Platinum"
            formula={`X₆ = ${detalles[5]?.paquetes ?? 0} ≤ 1`}
            cumple={(detalles[5]?.paquetes ?? 0) <= 1}
            detalle={(detalles[5]?.paquetes ?? 0) === 1 ? 'Se adquirió 1 paquete Platinum.' : 'No se adquirió paquete Platinum.'} />
        </div>

        {/* ── Función objetivo expandida ───────────────────────────────── */}
        <section className="bg-surface-container-lowest border border-[#D7C8A0] rounded-xl p-unit-lg">
          <h4 className="font-bold text-primary mb-unit-md flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">functions</span>
            Verificación de la Función Objetivo
          </h4>
          <p className="font-mono text-sm text-on-surface-variant mb-1">
            Max Z = 45X₁ + 70X₂ + 60X₃ + 190X₄ + 200X₅ + 1200X₆
          </p>
          <p className="font-mono text-sm text-on-surface mb-1">
            Z = {detalles.map((d) => `${d.ganancia_paquete}(${d.paquetes})`).join(' + ')}
          </p>
          <p className="font-mono text-sm text-on-surface">
            Z = {detalles.map((d) => d.ganancia_producto).join(' + ')} ={' '}
            <strong className="text-secondary text-base">Bs. {ganancia_maxima.toLocaleString()}</strong>
          </p>
        </section>

        {/* ── 3. GRÁFICAS ─────────────────────────────────────────────── */}
        <section>
          <h2 className="text-xl font-bold text-primary mb-unit-md flex items-center gap-2">
            <span className="material-symbols-outlined text-[22px]">bar_chart</span>
            Gráficas de análisis
          </h2>
          <GraficasResultados detalles={detalles} />
        </section>

        {/* ── 4. INTERPRETACIÓN FINAL ─────────────────────────────────── */}
        <section className="bg-secondary-container border border-outline-variant rounded-xl p-unit-lg flex gap-unit-md items-start">
          <span className="material-symbols-outlined text-on-secondary-container text-[36px] mt-1 shrink-0"
            style={{ fontVariationSettings: "'FILL' 1" }}>
            school
          </span>
          <div>
            <h4 className="font-bold text-xl text-on-secondary-container mb-2">Interpretación final</h4>
            <p className="text-on-secondary-container text-base leading-relaxed mb-3">{interpretacion}</p>
            <p className="text-on-secondary-container text-base leading-relaxed">{conclusion}</p>
          </div>
        </section>

        {/* ── Botón reiniciar ──────────────────────────────────────────── */}
        <div className="flex justify-center pt-4 pb-12">
          <button onClick={onRestart}
            className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#D7C8A0] text-primary rounded-lg font-bold hover:bg-surface-container transition-all">
            <span className="material-symbols-outlined">restart_alt</span>
            Nueva Simulación
          </button>
        </div>

      </main>
    </div>
  );
}
