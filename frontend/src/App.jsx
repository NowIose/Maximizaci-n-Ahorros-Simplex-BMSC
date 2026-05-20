import { useState } from 'react';
import LandingPage from './LandingPage';
import DiagnosticForm from './DiagnosticForm';
import ResultsDashboard from './ResultsDashboard';

function App() {
  // 0 = Landing, 1 = Formulario, 2 = Resultados
  const [step, setStep] = useState(0);
  const [simplexResults, setSimplexResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async ({ capital, liquidez }) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:5000/api/simplex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ capital, liquidez }),
      });

      const data = await response.json();

      if (data.status === 'exito') {
        setSimplexResults(data);
        setStep(2);
      } else if (data.status === 'infactible') {
        // Mostramos el mensaje de infactibilidad en el dashboard
        setSimplexResults({ status: 'infactible', mensaje: data.mensaje });
        setStep(2);
      } else {
        alert(data.mensaje || 'El algoritmo no encontró una solución factible con esos datos.');
      }
    } catch (error) {
      console.error('Error conectando al backend:', error);
      alert('Error: Asegúrate de que tu servidor Flask esté encendido en el puerto 5000.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestart = () => {
    setSimplexResults(null);
    setStep(0);
  };

  return (
    <div>
      {step === 0 && <LandingPage onStart={() => setStep(1)} />}
      {step === 1 && <DiagnosticForm onComplete={handleCalculate} isLoading={isLoading} />}
      {step === 2 && <ResultsDashboard resultados={simplexResults} onRestart={handleRestart} />}
    </div>
  );
}

export default App;
