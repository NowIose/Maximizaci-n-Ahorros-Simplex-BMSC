import { useState } from 'react';
import LandingPage from './LandingPage';
import GoalSelection from './GoalSelection';
import DiagnosticForm from './DiagnosticForm';
import ResultsDashboard from './ResultsDashboard';

function App() {
  // Maneja en qué pantalla estamos (0=Landing, 1=Meta, 2=Recursos, 3=Resultados)
  const [step, setStep] = useState(0);
  
  // Guarda los datos del usuario en memoria
  const [formData, setFormData] = useState({ meta: '' });
  
  // Guarda la respuesta del algoritmo Simplex desde Flask
  const [simplexResults, setSimplexResults] = useState(null);

  // Paso 1: Usuario elige su meta
  const handleMetaSelect = (metaSeleccionada) => {
    setFormData({ ...formData, meta: metaSeleccionada });
    setStep(2); // Avanza a Recursos
  };

  // Paso 2: Usuario envía sus recursos y nos conectamos a Flask
  const handleCalculate = async (resourcesData) => {
    // Convertir el texto de retiro a un número lógico para el backend
    let numeroRetiros = 1;
    if (resourcesData.retiros === 'ninguno') numeroRetiros = 0;
    if (resourcesData.retiros === 'ocasional') numeroRetiros = 2;
    if (resourcesData.retiros === 'frecuente') numeroRetiros = 10;

    const payload = {
      capital: resourcesData.capital,
      meta: formData.meta, // Lo trajimos de la pantalla anterior
      retiros: numeroRetiros
    };

    try {
      // Llamada HTTP al Backend (Flask)
      const response = await fetch('http://127.0.0.1:5000/api/simplex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      
      if(data.status === 'exito') {
        setSimplexResults(data);
        setStep(3); // Avanza a Resultados
      } else {
        alert("El algoritmo no encontró una solución factible con esos datos.");
      }
    } catch (error) {
      console.error("Error conectando al backend:", error);
      alert("Error: Asegúrate de que tu servidor Flask esté encendido en el puerto 5000.");
    }
  };

  // Para volver a empezar
  const handleRestart = () => {
    setFormData({ meta: '' });
    setSimplexResults(null);
    setStep(0);
  };

  // Renderizado condicional
  return (
    <div>
      {step === 0 && <LandingPage onStart={() => setStep(1)} />}
      {step === 1 && <GoalSelection onSelect={handleMetaSelect} />}
      {step === 2 && <DiagnosticForm onComplete={handleCalculate} />}
      {step === 3 && <ResultsDashboard resultados={simplexResults} onRestart={handleRestart} />}
    </div>
  );
}

export default App;