import { useState } from 'react';

export default function DiagnosticForm({ onComplete }) {
  const [monto, setMonto] = useState('');
  const [horizonte, setHorizonte] = useState(12);
  const [frecuencia, setFrecuencia] = useState('ninguno');

  const handleSubmit = (e) => {
    e.preventDefault();
    onComplete({
      capital: monto,
      meses: horizonte,
      retiros: frecuencia
    });
  };

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative Elements (Asymmetric) */}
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
          <button className="bg-primary-container text-on-primary-container px-unit-md py-2 rounded-lg font-bold hover:bg-primary hover:text-white transition-all duration-200 active:scale-95">
            Empezar
          </button>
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
              <span className="mt-2 text-sm text-primary font-semibold">Perfil</span>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold ring-4 ring-background">
                2
              </div>
              <span className="mt-2 text-sm text-primary font-semibold">Recursos</span>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold ring-4 ring-background">
                3
              </div>
              <span className="mt-2 text-sm text-on-surface-variant font-semibold">Estrategia</span>
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="max-w-2xl mx-auto">
          <header className="text-center mb-unit-lg">
            <h1 className="text-4xl font-bold text-primary mb-unit-sm">Dinos un poco más sobre tus recursos</h1>
            <p className="text-lg text-on-surface-variant">Personalizaremos tu plan de ahorro e inversión basado en tu liquidez y objetivos de tiempo.</p>
          </header>

          <section className="bg-surface-container-lowest border border-[#D7C8A0] rounded-xl p-unit-lg shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Monto Total */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-unit-sm uppercase tracking-wider" htmlFor="amount">
                  Monto Total a Ahorrar (Bs)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold">Bs.</span>
                  <input 
                    id="amount" 
                    type="number" 
                    required 
                    value={monto}
                    onChange={(e) => setMonto(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white border border-[#D7C8A0] rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200 text-2xl font-bold text-on-surface" 
                    placeholder="0.00" 
                  />
                </div>
                <p className="mt-2 text-sm text-on-surface-variant flex items-center gap-1 font-medium">
                  <span className="material-symbols-outlined text-[16px]">info</span>
                  Monto mínimo sugerido para apertura: Bs. 1,000
                </p>
              </div>

              {/* Horizonte de Tiempo */}
              <div>
                <div className="flex justify-between items-center mb-unit-sm">
                  <label className="block text-sm font-semibold text-primary uppercase tracking-wider" htmlFor="horizon">
                    Horizonte de Tiempo
                  </label>
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-sm font-bold">
                    {horizonte} Meses
                  </span>
                </div>
                <div className="relative pt-4">
                  <input 
                    id="horizon" 
                    type="range" 
                    min="1" 
                    max="60" 
                    value={horizonte}
                    onChange={(e) => setHorizonte(e.target.value)}
                    className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary" 
                  />
                  <div className="flex justify-between mt-4 text-sm text-on-surface-variant font-medium">
                    <span>1 Mes</span>
                    <span>5 Años</span>
                  </div>
                </div>
                
                {/* Alerta dinámica si elige menos de 3 meses */}
                {horizonte < 3 && (
                  <div className="mt-4 p-3 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-lg flex items-start gap-3 border border-tertiary-container animate-pulse">
                    <span className="material-symbols-outlined">warning</span>
                    <p className="text-sm font-medium">Plazos menores a 3 meses pueden limitar el acceso a productos de rendimiento compuesto.</p>
                  </div>
                )}
              </div>

              {/* Frecuencia de Retiro */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-unit-md uppercase tracking-wider">
                  Frecuencia de Retiro Mensual
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Opción Ninguno */}
                  <label className={`relative flex items-center p-4 border rounded-lg cursor-pointer transition-all ${frecuencia === 'ninguno' ? 'border-primary bg-surface-container-low' : 'border-[#D7C8A0] hover:bg-surface-container-low'}`}>
                    <input type="radio" name="withdraw" className="sr-only peer" checked={frecuencia === 'ninguno'} onChange={() => setFrecuencia('ninguno')} />
                    <div className="w-full text-center">
                      <div className="font-bold text-on-surface">Ninguno</div>
                      <div className="text-sm text-on-surface-variant">Ahorro puro</div>
                    </div>
                    {frecuencia === 'ninguno' && (
                      <div className="absolute top-2 right-2 text-primary">
                        <span className="material-symbols-outlined text-[20px]" data-weight="fill">check_circle</span>
                      </div>
                    )}
                  </label>

                  {/* Opción Ocasional */}
                  <label className={`relative flex items-center p-4 border rounded-lg cursor-pointer transition-all ${frecuencia === 'ocasional' ? 'border-primary bg-surface-container-low' : 'border-[#D7C8A0] hover:bg-surface-container-low'}`}>
                    <input type="radio" name="withdraw" className="sr-only peer" checked={frecuencia === 'ocasional'} onChange={() => setFrecuencia('ocasional')} />
                    <div className="w-full text-center">
                      <div className="font-bold text-on-surface">1 - 2 veces</div>
                      <div className="text-sm text-on-surface-variant">Retiros ocasionales</div>
                    </div>
                    {frecuencia === 'ocasional' && (
                      <div className="absolute top-2 right-2 text-primary">
                        <span className="material-symbols-outlined text-[20px]" data-weight="fill">check_circle</span>
                      </div>
                    )}
                  </label>

                  {/* Opción Frecuente */}
                  <label className={`relative flex items-center p-4 border rounded-lg cursor-pointer transition-all ${frecuencia === 'frecuente' ? 'border-primary bg-surface-container-low' : 'border-[#D7C8A0] hover:bg-surface-container-low'}`}>
                    <input type="radio" name="withdraw" className="sr-only peer" checked={frecuencia === 'frecuente'} onChange={() => setFrecuencia('frecuente')} />
                    <div className="w-full text-center">
                      <div className="font-bold text-on-surface">Frecuente</div>
                      <div className="text-sm text-on-surface-variant">Alta liquidez</div>
                    </div>
                    {frecuencia === 'frecuente' && (
                      <div className="absolute top-2 right-2 text-primary">
                        <span className="material-symbols-outlined text-[20px]" data-weight="fill">check_circle</span>
                      </div>
                    )}
                  </label>

                </div>
              </div>

              {/* Action Area */}
              <div className="pt-6">
                <button type="submit" className="w-full bg-secondary text-white py-4 rounded-lg font-bold text-xl shadow-lg hover:shadow-xl hover:bg-primary transition-all duration-200 active:scale-95 flex items-center justify-center gap-2">
                  Calcular Estrategia
                  <span className="material-symbols-outlined">trending_up</span>
                </button>
                <p className="text-center mt-4 text-on-surface-variant text-sm font-medium">
                  Al hacer clic, nuestro algoritmo procesará las variables de mercado para darte el mejor rendimiento.
                </p>
              </div>

            </form>
          </section>

          {/* Information Cards */}
          <div className="mt-unit-lg grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div className="p-unit-md bg-white border-l-4 border-secondary rounded-r-lg shadow-sm">
              <h3 className="font-bold text-primary mb-1">Seguridad Garantizada</h3>
              <p className="text-sm text-on-surface-variant font-medium">Tus datos están encriptados bajo estándares bancarios internacionales.</p>
            </div>
            <div className="p-unit-md bg-white border-l-4 border-secondary rounded-r-lg shadow-sm">
              <h3 className="font-bold text-primary mb-1">Flexibilidad Total</h3>
              <p className="text-sm text-on-surface-variant font-medium">Puedes ajustar estos parámetros en cualquier momento de tu simulación.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container border-t border-outline-variant mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-[1120px] mx-auto py-8 px-margin-mobile md:px-gutter w-full">
          <div className="text-lg font-bold text-primary mb-4 md:mb-0">
            Asesor Financiero Robótico
          </div>
          <div className="flex flex-wrap justify-center gap-6 mb-4 md:mb-0">
            <a className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Privacidad</a>
            <a className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Términos de Uso</a>
            <a className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Contacto</a>
            <a className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Centro de Ayuda</a>
          </div>
          <p className="text-sm font-medium text-on-surface-variant text-center md:text-right">
            © 2024 Asesor Financiero Robótico. Estabilidad y Crecimiento.
          </p>
        </div>
      </footer>
    </div>
  );
}