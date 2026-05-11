# Maximización de Ahorros BMSC

Este proyecto es una herramienta de optimización financiera de vanguardia que utiliza el **Algoritmo Simplex** para maximizar los rendimientos de ahorros e inversión en el **Banco Mercantil Santa Cruz (BMSC)**. La aplicación integra un backend matemático robusto con una interfaz moderna y animada.

 **Repositorio:** [https://github.com/NowIose/Maximizaci-n-Ahorros-Simplex-BMSC](https://github.com/NowIose/Maximizaci-n-Ahorros-Simplex-BMSC)

---

##  Arquitectura del Proyecto

El sistema se divide en tres fases críticas que garantizan una asesoría precisa:

1.  **Diagnóstico de Intención:** Captura de metas (Fondo de emergencia, Crecimiento rápido o Capital grande).
2.  **Motor Simplex (Python):** Resolución matricial de la función objetivo basada en 8 productos financieros del BMSC.
3.  **Plan Maestro:** Presentación de resultados con explicaciones dinámicas de las restricciones aplicadas.

##  Tecnologías

* **Frontend:** React 18, Vite, Tailwind CSS v4 (estilos modernos), Framer Motion (animaciones).
* **Backend:** Flask, Flask-CORS.
* **Ciencia de Datos:** NumPy y SciPy (Optimización Lineal).

---

## Instalación y Uso Local

Sigue estos pasos para ejecutar el proyecto en tu entorno:

### 1. Clonar el repositorio
```bash o terminal comun
git clone https://github.com/NowIose/Maximizaci-n-Ahorros-Simplex-BMSC.git


2. Servidor Backend (Flask)
    Navegar a la carpeta: 
                        cd backend

    Crear entorno virtual:
                        python -m venv venv
    Activar entorno:
                        Windows: .\venv\Scripts\activate
                        Linux/Mac: source venv/bin/activate

    Instalar dependencias: 
                        pip install -r requirements.txt

    Ejecutar: 
                        python app.py


3. Interfaz Frontend (React)
    Abrir una nueva terminal en la raíz.

    Navegar a la carpeta: 
                        cd frontend

    Instalar paquetes: 
                        npm install

    Iniciar desarrollo: 
                        npm run dev