"use client";

import {
  AreaChart,
  BarChart,
  LineChart,
  PieChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Area,
  Bar,
  Line,
  Pie,
  Cell,
} from "recharts";
import SectionHeading from "./SectionHeading";

const loadTestData = [
  { name: "Execução 1", value: 250000 },
  { name: "Execução 2", value: 500000 },
  { name: "Execução 3", value: 1000000 },
  { name: "Execução 4", value: 2000000 },
  { name: "Execução 5", value: 4000000 },
];

const testTypesData = [
  { name: "Automação", value: 40 },
  { name: "API", value: 25 },
  { name: "Performance", value: 20 },
  { name: "Exploratório", value: 15 },
];

const llmEvalData = [
  { name: "2023", value: 0.58 },
  { name: "2024", value: 0.66 },
  { name: "2025", value: 0.74 },
  { name: "2026", value: 0.81 },
];

const werData = [
  { name: "Lote 1", value: 18 },
  { name: "Lote 2", value: 12 },
  { name: "Lote 3", value: 9 },
  { name: "Lote 4", value: 6 },
];

const tooltipStyle = {
  background: "#10101A",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
};

export default function Dashboard() {
  return (
    <section id="metricas" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Métricas"
          title="Métricas e Gráficos"
          sub="Gráficos simulados com base no trabalho descrito nos currículos."
        />
        <div className="dashboard-grid">
          <div className="chart-card">
            <h3>Registros por execução de load test</h3>
            <p className="chart-desc">Valores simulados de registros (execuções de carga).</p>
              <AreaChart data={loadTestData} width={360} height={240} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradLoad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.6)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.6)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="value" name="Registros" stroke="#8B5CF6" fill="url(#gradLoad)" />
              </AreaChart>
          </div>

          <div className="chart-card">
            <h3>Distribuição dos tipos de teste</h3>
            <p className="chart-desc">Proporção simulada dos tipos de teste aplicados.</p>
              <PieChart width={360} height={240}>
                <Pie data={testTypesData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>
                  {testTypesData.map((entry, index) => (
                    <Cell key={entry.name} fill={["#8B5CF6", "#22D3EE", "#F472B6", "#34D399"][index % 4]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
          </div>

          <div className="chart-card">
            <h3>Evolução da avaliação de LLMs (DeepEval)</h3>
            <p className="chart-desc">Scores simulados de avaliação de modelos.</p>
              <LineChart data={llmEvalData} width={360} height={240} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.6)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.6)" fontSize={12} domain={[0, 1]} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="value" stroke="#22D3EE" />
              </LineChart>
          </div>

          <div className="chart-card">
            <h3>Redução do WER nos documentos (OCR)</h3>
            <p className="chart-desc">WER simulado em lotes de documentos escaneados.</p>
              <BarChart data={werData} width={360} height={240} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.6)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.6)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="value" name="WER (%)" fill="#F472B6" />
              </BarChart>
          </div>
        </div>
      </div>
    </section>
  );
}
