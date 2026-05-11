export default function GoalSelection({ onSelect }) {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="bg-surface border-b border-outline-variant shadow-sm fixed top-0 left-0 right-0 z-50">
        <div className="flex justify-between items-center max-w-[1120px] mx-auto px-margin-mobile md:px-gutter w-full h-16">
          <div className="text-xl md:text-2xl font-bold text-primary">
            Asesor Financiero Robótico
          </div>
          <nav className="hidden md:flex items-center gap-gutter">
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Simulador</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Estrategias</a>
            <a className="text-primary font-bold border-b-2 border-primary pb-1" href="#">Metas</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-24 pb-unit-xl px-margin-mobile md:px-gutter flex flex-col items-center">
        {/* Progress Indicator Simplificado */}
        <div className="max-w-xl mx-auto w-full mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-outline-variant -z-10 -translate-y-1/2"></div>
            <div className="absolute top-1/2 left-0 w-0 h-0.5 bg-primary -z-10 -translate-y-1/2"></div>
            
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold ring-4 ring-background">1</div>
              <span className="mt-2 text-sm text-primary font-semibold">Perfil</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold ring-4 ring-background">2</div>
              <span className="mt-2 text-sm text-on-surface-variant">Recursos</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold ring-4 ring-background">3</div>
              <span className="mt-2 text-sm text-on-surface-variant">Estrategia</span>
            </div>
          </div>
        </div>

        <div className="max-w-[1120px] w-full text-center mb-unit-xl">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-unit-sm">¿Cuál es tu meta financiera?</h1>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">Selecciona el objetivo que mejor se adapte a tu situación actual para que nuestro algoritmo diseñe tu estrategia personalizada.</p>
        </div>

        {/* Meta Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter max-w-[1120px] w-full">
          {/* Card 1: Emergencia */}
          <button onClick={() => onSelect('emergencia')} className="bg-surface-container-lowest border border-[#D7C8A0] rounded-lg p-unit-lg flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-xl group">
            <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mb-unit-md group-hover:bg-[#9ef6b6] transition-colors">
              <span className="material-symbols-outlined text-[40px] text-primary">shield</span>
            </div>
            <h3 className="text-2xl font-bold text-primary mb-unit-sm">Fondo de Emergencia</h3>
            <p className="text-on-surface-variant mb-unit-lg">Construye un colchón de seguridad con enfoque en protección y un 30% de liquidez inmediata.</p>
            <div className="mt-auto flex items-center gap-1 text-secondary font-semibold text-sm">
              <span>SELECCIONAR</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </button>

          {/* Card 2: Crecimiento */}
          <button onClick={() => onSelect('crecimiento')} className="bg-surface-container-lowest border border-[#D7C8A0] rounded-lg p-unit-lg flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-xl group relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-secondary"></div>
            <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mb-unit-md group-hover:bg-[#b7f568] transition-colors">
              <span className="material-symbols-outlined text-[40px] text-secondary">rocket_launch</span>
            </div>
            <h3 className="text-2xl font-bold text-primary mb-unit-sm">Crecer Rápido</h3>
            <p className="text-on-surface-variant mb-unit-lg">Maximiza tus rendimientos a través de variables de alto impacto y crecimiento dinámico.</p>
            <div className="mt-auto flex items-center gap-1 text-secondary font-semibold text-sm">
              <span>SELECCIONAR</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </button>

          {/* Card 3: Patrimonio */}
          <button onClick={() => onSelect('patrimonio')} className="bg-surface-container-lowest border border-[#D7C8A0] rounded-lg p-unit-lg flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-xl group">
            <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mb-unit-md group-hover:bg-[#9ef6b6] transition-colors">
              <span className="material-symbols-outlined text-[40px] text-primary">account_balance_wallet</span>
            </div>
            <h3 className="text-2xl font-bold text-primary mb-unit-sm">Capital Grande</h3>
            <p className="text-on-surface-variant mb-unit-lg">Gestión patrimonial avanzada. Desbloquea módulos premium para montos superiores a 10,000 Bs.</p>
            <div className="mt-auto flex items-center gap-1 text-secondary font-semibold text-sm">
              <span>SELECCIONAR</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </button>
        </div>
      </main>
    </div>
  );
}