import SectionHeading from "./SectionHeading";

const cards = [
  {
    icon: "🎯",
    title: "Estratégia de Testes",
    text: "Aplicação prática da Pirâmide de Testes (Unit > Integration > E2E) e Shift-Left, com testes exploratórios baseados em risco e UAT.",
    tags: ["Test Pyramid", "Shift-Left", "Risco-baseado"],
  },
  {
    icon: "🧪",
    title: "Tipos de Teste",
    text: "Funcionais, não funcionais (carga e estresse), API REST, exploratórios, regressão, sanity/smoke e UAT.",
    tags: ["Funcional", "Carga/Estresse", "API REST", "Exploratório", "Regressão"],
  },
  {
    icon: "⚙️",
    title: "Automação",
    text: "Cypress, Playwright e Robot Framework, com foco em mantenibilidade (Page Object Model).",
    tags: ["Cypress", "Playwright", "Robot Framework", "Page Object Model"],
  },
  {
    icon: "🔗",
    title: "API & Contratos",
    text: "Validação de contratos REST entre front-end e back-end (.NET): schema, códigos de status, tipos, limites e negativos (Postman, SoapUI, Swagger/OpenAPI).",
    tags: ["REST", "Postman", "SoapUI", "OpenAPI"],
  },
  {
    icon: "🚀",
    title: "Performance & Confiabilidade",
    text: "JMeter (distribuído), k6, Locust; tuning de JVM e análise de thresholds; identificação de gargalos e limites reais.",
    tags: ["JMeter", "k6", "Locust", "JVM Tuning"],
  },
  {
    icon: "📊",
    title: "Observabilidade",
    text: "Grafana, InfluxDB, logs e métricas (Azure / Windows) para análise de erros e latência.",
    tags: ["Grafana", "InfluxDB", "Azure"],
  },
  {
    icon: "🔄",
    title: "CI/CD & Versionamento",
    text: "Git, GitHub Actions, pipelines de CI/CD, Docker, execução local com ACT.",
    tags: ["Git", "GitHub Actions", "Docker", "ACT"],
  },
  {
    icon: "🤖",
    title: "IA Aplicada a QA",
    text: "Geração de dados de teste, validação de dados (OCR/SQL) e uso de LLMs para otimizar o ROI de testes.",
    tags: ["LLM", "OCR", "SQL"],
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Expertise"
          title="Expertise"
          sub="Ferramentas e metodologias aplicadas no dia a dia."
        />
        <div className="grid grid-4">
          {cards.map((c) => (
            <div className="card" key={c.title}>
              <div className="card-icon">{c.icon}</div>
              <h3 className="card-title">{c.title}</h3>
              <p className="card-text">{c.text}</p>
              <div className="tags">
                {c.tags.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
