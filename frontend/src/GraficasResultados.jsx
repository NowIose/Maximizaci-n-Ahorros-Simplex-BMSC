import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, LabelList,
} from 'recharts';

// ── Paleta coherente con el design system del proyecto ────────────────────
const COLORES = [
  '#004d27', // primary
  '#416900', // secondary
  '#006837', // primary-container
  '#457000', // on-secondary-container
  '#8CC63F', // slider thumb
  '#b7f568', // secondary-container
];

const COLOR_CAPITAL  = '#004d27';
const COLOR_GANANCIA = '#416900';

// ── Tooltip personalizado para montos en Bs ───────────────────────────────
function TooltipBs({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#D7C8A0] rounded-lg shadow-lg p-3 text-sm">
      <p className="font-bold text-primary mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-semibold">
          {p.name}: Bs. {Number(p.value).toLocaleString()}
        </p>
      ))}
    </div>
  );
}

// ── Tooltip para paquetes (sin "Bs.") ─────────────────────────────────────
function TooltipPaquetes({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#D7C8A0] rounded-lg shadow-lg p-3 text-sm">
      <p className="font-bold text-primary mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-semibold">
          {p.name}: {p.value} paquete{p.value !== 1 ? 's' : ''}
        </p>
      ))}
    </div>
  );
}

// ── Tooltip para tasas ────────────────────────────────────────────────────
function TooltipTasa({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#D7C8A0] rounded-lg shadow-lg p-3 text-sm">
      <p className="font-bold text-primary mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-semibold">
          Tasa: {p.value}%
        </p>
      ))}
    </div>
  );
}

// ── Label personalizado para el Pie ──────────────────────────────────────
function LabelPie({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  if (percent < 0.05) return null; // no mostrar si < 5%
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      fontSize={12} fontWeight="bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

// ── Tarjeta contenedora de cada gráfica ──────────────────────────────────
function GraficaCard({ titulo, icono, children }) {
  return (
    <div className="bg-surface-container-lowest border border-[#D7C8A0] rounded-xl shadow-sm overflow-hidden">
      <div className="bg-surface-container-low border-b border-[#D7C8A0] px-6 py-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-[22px]">{icono}</span>
        <h3 className="font-bold text-primary text-lg">{titulo}</h3>
      </div>
      <div className="p-4 md:p-6">{children}</div>
    </div>
  );
}

// ── Componente principal exportado ────────────────────────────────────────
export default function GraficasResultados({ detalles }) {
  // Datos para todas las gráficas de barras (todos los productos)
  const dataTodos = detalles.map((d) => ({
    nombre:   d.nombre,
    paquetes: d.paquetes,
    capital:  d.capital_invertido,
    ganancia: d.ganancia_producto,
    tasa:     parseFloat(d.tasa),   // "9%" → 9
  }));

  // Solo productos activos para el Pie
  const dataPie = detalles
    .filter((d) => d.capital_invertido > 0)
    .map((d, i) => ({
      name:  d.nombre,
      value: d.capital_invertido,
      color: COLORES[i % COLORES.length],
    }));

  const alturaGrafica = 300;

  return (
    <div className="space-y-unit-lg">

      {/* ── 1. Paquetes seleccionados ─────────────────────────────────── */}
      <GraficaCard titulo="Cantidad de paquetes seleccionados por producto" icono="inventory_2">
        <ResponsiveContainer width="100%" height={alturaGrafica}>
          <BarChart data={dataTodos} margin={{ top: 16, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#bec9be" />
            <XAxis dataKey="nombre" tick={{ fontSize: 12, fill: '#3f4940' }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#3f4940' }}
              label={{ value: 'Paquetes', angle: -90, position: 'insideLeft', offset: 10,
                style: { fontSize: 11, fill: '#3f4940' } }} />
            <Tooltip content={<TooltipPaquetes />} />
            <Bar dataKey="paquetes" name="Paquetes" fill={COLOR_CAPITAL} radius={[4, 4, 0, 0]}>
              <LabelList dataKey="paquetes" position="top"
                style={{ fontSize: 12, fontWeight: 'bold', fill: '#004d27' }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GraficaCard>

      {/* ── 2. Distribución del capital (Pie) ────────────────────────── */}
      <GraficaCard titulo="Distribución del capital invertido" icono="pie_chart">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <ResponsiveContainer width="100%" height={alturaGrafica}>
            <PieChart>
              <Pie
                data={dataPie}
                cx="50%"
                cy="50%"
                outerRadius={110}
                dataKey="value"
                labelLine={false}
                label={<LabelPie />}
              >
                {dataPie.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`Bs. ${Number(value).toLocaleString()}`, 'Capital']}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Leyenda manual */}
          <div className="flex flex-col gap-2 min-w-[160px]">
            {dataPie.map((entry, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: entry.color }} />
                <span className="text-sm text-on-surface font-medium">{entry.name}</span>
                <span className="text-sm text-on-surface-variant ml-auto font-bold">
                  Bs. {entry.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </GraficaCard>

      {/* ── 3. Ganancia por producto ──────────────────────────────────── */}
      <GraficaCard titulo="Ganancia obtenida por producto" icono="trending_up">
        <ResponsiveContainer width="100%" height={alturaGrafica}>
          <BarChart data={dataTodos} margin={{ top: 16, right: 16, left: 8, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#bec9be" />
            <XAxis dataKey="nombre" tick={{ fontSize: 12, fill: '#3f4940' }} />
            <YAxis tick={{ fontSize: 12, fill: '#3f4940' }}
              tickFormatter={(v) => `Bs.${(v / 1000).toFixed(0)}k`}
              label={{ value: 'Ganancia (Bs)', angle: -90, position: 'insideLeft', offset: 10,
                style: { fontSize: 11, fill: '#3f4940' } }} />
            <Tooltip content={<TooltipBs />} />
            <Bar dataKey="ganancia" name="Ganancia" fill={COLOR_GANANCIA} radius={[4, 4, 0, 0]}>
              <LabelList dataKey="ganancia"
                formatter={(v) => v > 0 ? `Bs.${v.toLocaleString()}` : ''}
                position="top"
                style={{ fontSize: 11, fontWeight: 'bold', fill: '#416900' }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GraficaCard>

      {/* ── 4. Capital invertido vs Ganancia (barras agrupadas) ───────── */}
      <GraficaCard titulo="Comparación entre capital invertido y ganancia obtenida" icono="compare_arrows">
        <ResponsiveContainer width="100%" height={alturaGrafica}>
          <BarChart data={dataTodos} margin={{ top: 16, right: 16, left: 8, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#bec9be" />
            <XAxis dataKey="nombre" tick={{ fontSize: 12, fill: '#3f4940' }} />
            <YAxis tick={{ fontSize: 12, fill: '#3f4940' }}
              tickFormatter={(v) => `Bs.${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<TooltipBs />} />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <Bar dataKey="capital"  name="Capital invertido" fill={COLOR_CAPITAL}  radius={[4, 4, 0, 0]} />
            <Bar dataKey="ganancia" name="Ganancia obtenida"  fill={COLOR_GANANCIA} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </GraficaCard>

      {/* ── 5. Tasas aproximadas ──────────────────────────────────────── */}
      <GraficaCard titulo="Tasa aproximada por producto" icono="percent">
        <ResponsiveContainer width="100%" height={alturaGrafica}>
          <BarChart data={dataTodos} margin={{ top: 16, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#bec9be" />
            <XAxis dataKey="nombre" tick={{ fontSize: 12, fill: '#3f4940' }} />
            <YAxis tick={{ fontSize: 12, fill: '#3f4940' }}
              tickFormatter={(v) => `${v}%`}
              label={{ value: 'Tasa (%)', angle: -90, position: 'insideLeft', offset: 10,
                style: { fontSize: 11, fill: '#3f4940' } }} />
            <Tooltip content={<TooltipTasa />} />
            <Bar dataKey="tasa" name="Tasa" radius={[4, 4, 0, 0]}>
              {dataTodos.map((entry, i) => (
                <Cell key={i} fill={COLORES[i % COLORES.length]} />
              ))}
              <LabelList dataKey="tasa"
                formatter={(v) => `${v}%`}
                position="top"
                style={{ fontSize: 12, fontWeight: 'bold', fill: '#004d27' }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GraficaCard>

    </div>
  );
}
