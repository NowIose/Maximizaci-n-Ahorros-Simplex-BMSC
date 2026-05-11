export default function ResultsDashboard({ resultados, onRestart }) {
  if (!resultados) return <div className="min-h-screen flex items-center justify-center text-2xl text-primary font-bold">Calculando Simplex...</div>;

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      <header className="bg-surface border-b border-outline-variant shadow-sm sticky top-0 z-50">
        <div className="flex justify-between items-center max-w-[1120px] mx-auto px-margin-mobile md:px-gutter w-full h-16">
          <div className="text-xl md:text-2xl font-bold text-primary">Asesor Financiero Robótico</div>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto px-margin-mobile md:px-gutter py-unit-lg space-y-unit-lg w-full flex-grow">
        <section className="text-center md:text-left space-y-unit-sm pt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">Tu Estrategia de Maximización Optimizada</h1>
          <p className="text-on-surface-variant text-lg max-w-2xl">
            Nuestro algoritmo Simplex ha procesado tus variables para entregarte el máximo rendimiento posible bajo tus restricciones.
          </p>
        </section>

        {/* Sugerencia del Robot & Restricción Alert (FASE 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter my-8">
          <div className="p-unit-md bg-secondary-container rounded-lg border border-outline-variant flex gap-unit-md items-start">
            <span className="material-symbols-outlined text-on-secondary-container text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
            <div>
              <h4 className="font-bold text-xl text-on-secondary-container mb-2">Sugerencia del Algoritmo</h4>
              <p className="text-on-secondary-container text-base">{resultados.sugerencia_ventaja}</p>
            </div>
          </div>
          <div className="p-unit-md bg-error-container rounded-lg border border-error flex gap-unit-md items-start">
            <span className="material-symbols-outlined text-on-error-container text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
            <div>
              <h4 className="font-bold text-xl text-on-error-container mb-2">Restricción Simplex Aplicada</h4>
              <p className="text-on-error-container text-base">{resultados.restriccion_aplicada}</p>
            </div>
          </div>
        </div>

        {/* Yield Summary Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-4 flex flex-col justify-between p-unit-lg bg-surface-container-lowest border border-[#D7C8A0] rounded-lg shadow-sm border-t-4 border-secondary">
            <div>
              <span className="text-sm font-bold text-on-surface-variant tracking-wider">GANANCIA MÁXIMA ESTIMADA</span>
              <div className="mt-unit-sm flex items-baseline gap-2">
                <span className="text-4xl lg:text-5xl font-bold text-primary">Bs. {resultados.ganancia_anual.toLocaleString()}</span>
              </div>
            </div>
            <div className="mt-unit-lg space-y-2">
              <p className="text-on-surface font-semibold">Diversificación Lograda</p>
              <p className="text-2xl font-bold text-primary">{resultados.detalles.length} Productos Activos</p>
            </div>
          </div>

          <div className="md:col-span-8 p-unit-lg bg-surface-container-lowest border border-[#D7C8A0] rounded-lg shadow-sm flex flex-col md:flex-row items-center gap-gutter">
            <div className="flex-1 space-y-unit-sm w-full">
              <h3 className="text-2xl font-bold text-primary mb-4">Distribución de la Cartera</h3>
              <div className="space-y-3">
                {resultados.detalles.map((prod, index) => (
                  <div key={index} className="flex items-center justify-between border-b border-outline-variant pb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary"></div>
                      <span className="font-medium text-lg">{prod.nombre} ({prod.tasa})</span>
                    </div>
                    <span className="font-bold text-primary text-lg">Bs. {prod.monto.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown Table (FASE 2) */}
        <section className="bg-surface-container-lowest border border-[#D7C8A0] rounded-lg overflow-hidden shadow-sm mt-8">
          <div className="p-unit-md bg-surface-container-low border-b border-[#D7C8A0]">
            <h3 className="text-2xl font-bold text-primary">Desglose Detallado del Tableau Simplex</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container border-b border-outline-variant">
                  <th className="px-gutter py-4 text-sm font-bold text-on-surface-variant uppercase">Módulo</th>
                  <th className="px-gutter py-4 text-sm font-bold text-on-surface-variant uppercase">Producto</th>
                  <th className="px-gutter py-4 text-sm font-bold text-on-surface-variant uppercase">Tasa Anual</th>
                  <th className="px-gutter py-4 text-sm font-bold text-on-surface-variant uppercase">Monto Asignado</th>
                  <th className="px-gutter py-4 text-sm font-bold text-on-surface-variant uppercase">Rol en la Maximización</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {resultados.detalles.map((prod, index) => (
                  <tr key={index} className="hover:bg-surface-container-low transition-colors">
                    <td className="px-gutter py-4 font-semibold text-primary">{prod.modulo}</td>
                    <td className="px-gutter py-4 font-medium text-on-surface">{prod.nombre}</td>
                    <td className="px-gutter py-4 font-bold text-secondary">{prod.tasa}</td>
                    <td className="px-gutter py-4 font-bold text-on-surface">Bs. {prod.monto.toLocaleString()}</td>
                    <td className="px-gutter py-4">
                      <span className="px-3 py-1 bg-primary text-white rounded text-xs font-bold uppercase tracking-wider">{prod.rol}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex justify-center pt-8 pb-12">
          <button onClick={onRestart} className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#D7C8A0] text-primary rounded-lg font-bold hover:bg-surface-container transition-all">
            <span className="material-symbols-outlined">restart_alt</span>
            Reiniciar Simulación
          </button>
        </div>
      </main>
    </div>
  );
}