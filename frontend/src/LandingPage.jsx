export default function LandingPage({ onStart }) {
  return (
    <div className="bg-background text-on-background">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-surface border-b border-outline-variant shadow-sm h-16">
        <div className="flex justify-between items-center max-w-[1120px] mx-auto px-margin-mobile md:px-gutter w-full h-full">
          <div className="text-xl md:text-2xl font-bold text-primary">
            Asesor Financiero Robótico
          </div>
          <nav className="hidden md:flex gap-unit-lg items-center">
            <a className="text-primary font-bold border-b-2 border-primary pb-1" href="#">Simulador</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Estrategias</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Metas</a>
          </nav>
          <button 
            onClick={onStart}
            className="bg-primary-container text-on-primary-container px-unit-md py-unit-xs rounded-lg font-semibold hover:bg-primary hover:text-white transition-all duration-200 active:scale-95"
          >
            Empezar
          </button>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[870px] flex items-center overflow-hidden hero-gradient">
          <div className="max-w-[1120px] mx-auto px-margin-mobile md:px-gutter w-full grid grid-cols-1 md:grid-cols-12 gap-unit-xl items-center py-unit-xl">
            <div className="md:col-span-7 flex flex-col items-start gap-unit-md">
              <div className="inline-flex items-center gap-unit-xs px-unit-sm py-1 bg-secondary-container text-on-secondary-container rounded-full text-sm font-semibold">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                Basado en el Algoritmo Simplex
              </div>
              <h1 className="font-bold text-5xl md:text-[56px] text-primary leading-tight">
                Optimiza tus Ahorros con <span className="text-secondary">Inteligencia Matemática</span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-[600px]">
                Maximizamos tus ganancias en el Banco Mercantil Santa Cruz utilizando modelos de optimización avanzada. Transforma tus ahorros en un motor de crecimiento constante.
              </p>
              <div className="flex flex-col sm:flex-row gap-unit-md mt-unit-sm w-full sm:w-auto">
                <button 
                  onClick={onStart}
                  className="bg-primary-container text-on-primary-container font-semibold px-8 py-4 rounded-lg text-lg hover:shadow-lg hover:brightness-110 transition-all duration-300 active:scale-95 flex items-center justify-center gap-2"
                >
                  Empezar Simulación
                  <span className="material-symbols-outlined">trending_up</span>
                </button>
              </div>
            </div>
            
            <div className="md:col-span-5 relative hidden md:block">
              <div className="relative z-10 bento-card bg-surface p-unit-lg rounded-xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-10 rounded-full -mr-16 -mt-16"></div>
                <div className="flex items-center justify-between mb-unit-lg">
                  <div>
                    <p className="text-sm font-semibold text-on-surface-variant">Rendimiento Estimado</p>
                    <h3 className="text-3xl font-bold text-secondary">+12.5% anual</h3>
                  </div>
                  <span className="material-symbols-outlined text-primary text-[48px]">account_balance</span>
                </div>
                <img alt="Gráfico Simplex" className="w-full h-48 object-cover rounded-lg mb-unit-md bg-slate-800" src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=1000" />
                <div className="space-y-unit-sm">
                  <div className="flex justify-between items-center py-2 border-b border-outline-variant">
                    <span className="text-on-surface-variant">Plazo Fijo</span>
                    <span className="text-primary font-bold">Optimizado</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-on-surface-variant">Riesgo</span>
                    <span className="text-on-secondary-container bg-secondary-container px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">Mínimo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pasos Section */}
        <section className="py-unit-xl bg-surface-container-low">
          <div className="max-w-[1120px] mx-auto px-margin-mobile md:px-gutter w-full">
            <div className="text-center mb-unit-xl">
              <h2 className="text-3xl font-bold text-primary mb-unit-sm">Tu Plan Maestro en 3 Simples Pasos</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">Nuestro asesor robótico procesa miles de variables en segundos para entregarte la mejor configuración de ahorro disponible.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-unit-lg">
              <div className="bento-card bg-surface p-unit-lg rounded-xl flex flex-col items-center text-center group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center mb-unit-md text-on-secondary-container group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[32px]">ads_click</span>
                </div>
                <h4 className="text-xl font-bold text-primary mb-2">1. Elige tu Meta</h4>
                <p className="text-on-surface-variant">Define qué quieres lograr: desde un fondo de emergencia hasta tu libertad financiera total.</p>
              </div>
              <div className="bento-card bg-surface p-unit-lg rounded-xl flex flex-col items-center text-center group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center mb-unit-md text-on-secondary-container group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[32px]">edit_note</span>
                </div>
                <h4 className="text-xl font-bold text-primary mb-2">2. Ingresa tus datos</h4>
                <p className="text-on-surface-variant">Dinos tu capital actual y capacidad de ahorro mensual de forma totalmente segura.</p>
              </div>
              <div className="bento-card bg-surface p-unit-lg rounded-xl flex flex-col items-center text-center border-t-4 border-t-secondary group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center mb-unit-md text-on-secondary-container group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[32px]">auto_awesome</span>
                </div>
                <h4 className="text-xl font-bold text-primary mb-2">3. Recibe tu Plan Maestro</h4>
                <p className="text-on-surface-variant">Obtén la hoja de ruta exacta optimizada por IA para maximizar tus retornos bancarios.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-surface-container border-t border-outline-variant py-8 text-center">
        <p className="text-sm text-on-surface-variant">© 2024 Asesor Financiero Robótico. Estabilidad y Crecimiento.</p>
      </footer>
    </div>
  );
}