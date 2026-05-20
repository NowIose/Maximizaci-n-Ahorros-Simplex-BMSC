import { useState } from 'react';

export default function DiagnosticForm({ onComplete }) {
  const [capital, setCapital]   = useState('');
  const [liquidez, setLiquidez] = useState('');
  const [error, setError]       = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const C = parseFloat(capital);
    const L = parseFloat(liquidez);

    if (!capital || isNaN(C) || C <= 0) {
      setError('El capital disponible debe ser un número mayor que 0.');
      return;
    }
    if (liquidez === '' || isNaN(L) || L < 0) {
      setError('La liquidez mínima debe ser un número mayor o igual a 0.');
      return;
    }
    if (L > C) {
      setError('La liquidez mínima no puede ser mayor que el capital disponible.');
      return;
    }

    onComplete({ capital: C, liquidez: L });
  };

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 -right-20 w-96 h-96 bg-primary opacity-[0.03] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute bottom-20 -left-20 w-64 h-64 bg-secondary opacity-[0.05] rounded-full pointer-events-none -z-10"></div>

      {/* TopAppBar */}
      <header className="bg-surface border-b border-outline-variant shadow-sm sticky top-0 z-50">
        <nav className="flex justify-between items-center max-w-[1120px] mx-auto px-margin-mobile md:px-gutter w-full h-16">
          <div className="text-xl md:text-2xl font-bold text-primary">
            Asesor Financiero Robótico
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Simulador</a>
            <a className="text-primary font-bold border-b-2 border-primary pb-1" href="#">Estrategias</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Metas</a>
          </div>
        </nav>
      </header>

      <main className="flex-grow max-w-[1120px] mx-auto px-margin-mobile md:px-gutter w-full py-unit-xl relative z-10">

        {/* Progress Indicator */}
        <div className="max-w-xl mx-auto mb-unit-xl">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-outline-variant -z-10 -translate-y-1/2"></div>
            <div className="absolute top-1/2 left-0 w-1/2 h-0.5 bg-primary -z-10 -translate-y-1/2 transition-all duration-500"></div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold ring-4 ring-background">
                <span className="material-symbols-outlined">check</span>
              </div>
              <span className="mt-2 text-sm text-primary font-semibold">Inicio</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold ring-4 ring-background">2</div>
              <span className="mt-2 text-sm text-primary font-semibold">Parámetros</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold ring-4 ring-background">3</div>
              <span className="mt-2 text-sm text-on-surface-variant font-semibold">Resultados</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          <header className="text-center mb-unit-lg">
            <h1 className="text-4xl font-bold text-primary mb-unit-sm">Ingresa los parámetros del modelo</h1>
            <p className="text-lg text-on-surface-variant">
              El algoritmo Simplex resolverá el modelo de programación entera para maximizar
              tu ganancia en 30 días con paquetes enteros de ahorro del BMSC.
            </p>
          </header>

          <section className="bg-surface-container-lowest border border-[#D7C8A0] rounded-xl p-unit-lg shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Capital disponible */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-unit-sm uppercase tracking-wider" htmlFor="capital">
                  Capital Disponible — C (Bs)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold">Bs.</span>
                  <input
                    id="capital"
                    type="number"
                    min="1"
                    step="any"
                    required
                    value={capital}
                    onChange={(e) => { setCapital(e.target.value); setError(''); }}
                    className="w-full pl-12 pr-4 py-4 bg-white border border-[#D7C8A0] rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200 text-2xl font-bold text-on-surface"
                    placeholder="50000"
                  />
                </div>
                <p className="mt-2 text-sm text-on-surface-variant flex items-center gap-1 font-medium">
                  <span className="material-symbols-outlined text-[16px]">info</span>
                  Monto total que deseas distribuir entre los productos de ahorro.
                </p>
              </div>

              {/* Liquidez mínima */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-unit-sm uppercase tracking-wider" htmlFor="liquidez">
                  Liquidez Mínima Requerida — L (Bs)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold">Bs.</span>
                  <input
                    id="liquidez"
                    type="number"
                    min="0"
                    step="any"
                    required
                    value={liquidez}
                    onChange={(e) => { setLiquidez(e.target.value); setError(''); }}
                    className="w-full pl-12 pr-4 py-4 bg-white border border-[#D7C8A0] rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200 text-2xl font-bold text-on-surface"
                    placeholder="5000"
                  />
                </div>
                <p className="mt-2 text-sm text-on-surface-variant flex items-center gap-1 font-medium">
                  <span className="material-symbols-outlined text-[16px]">info</span>
                  Monto mínimo que debe quedar en productos con alta liquidez (Dinámico + Crecer).
                </p>
              </div>

              {/* Restricciones del modelo (informativo) */}
              <div className="bg-surface-container-low border border-outline-variant rounded-lg p-unit-md space-y-2">
                <h4 className="font-bold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">functions</span>
                  Modelo matemático aplicado
                </h4>
                <p className="text-sm text-on-surface-variant font-mono">
                  <strong>Max Z</strong> = 45X₁ + 70X₂ + 60X₃ + 190X₄ + 200X₅ + 1200X₆
                </p>
                <p className="text-sm text-on-surface-variant font-mono">
                  s.a.&nbsp; 500X₁ + 1000X₂ + 1000X₃ + 1000X₄ + 1000X₅ + 10000X₆ ≤ C
                </p>
                <p className="text-sm text-on-surface-variant font-mono">
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;500X₁ + 1000X₂ ≥ L
                </p>
                <p className="text-sm text-on-surface-variant font-mono">
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;X₆ ≤ 1 &nbsp;|&nbsp; Xᵢ ∈ ℤ⁺
                </p>
              </div>

              {/* Error de validación */}
              {error && (
                <div className="p-3 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-lg flex items-start gap-3 border border-tertiary-container">
                  <span className="material-symbols-outlined">error</span>
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-secondary text-white py-4 rounded-lg font-bold text-xl shadow-lg hover:shadow-xl hover:bg-primary transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
                >
                  Resolver con Simplex
                  <span className="material-symbols-outlined">calculate</span>
                </button>
                <p className="text-center mt-4 text-on-surface-variant text-sm font-medium">
                  El algoritmo resolverá el modelo de programación entera mixta (MIP) en segundos.
                </p>
              </div>

            </form>
          </section>

          {/* Info cards */}
          <div className="mt-unit-lg grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div className="p-unit-md bg-white border-l-4 border-secondary rounded-r-lg shadow-sm">
              <h3 className="font-bold text-primary mb-1">Variables enteras</h3>
              <p className="text-sm text-on-surface-variant font-medium">
                El modelo trabaja con paquetes completos, no fracciones de inversión.
              </p>
            </div>
            <div className="p-unit-md bg-white border-l-4 border-secondary rounded-r-lg shadow-sm">
              <h3 className="font-bold text-primary mb-1">Periodo de 30 días</h3>
              <p className="text-sm text-on-surface-variant font-medium">
                Las ganancias representan el rendimiento aproximado en un mes.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-surface-container border-t border-outline-variant mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-[1120px] mx-auto py-8 px-margin-mobile md:px-gutter w-full">
          <div className="text-lg font-bold text-primary mb-4 md:mb-0">Asesor Financiero Robótico</div>
          <p className="text-sm font-medium text-on-surface-variant">© 2025 BMSC · Investigación Operativa I</p>
        </div>
      </footer>
    </div>
  );
}
