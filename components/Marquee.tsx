const items = [
  "QA",
  "Test Pyramid",
  "Shift-Left",
  "Cypress",
  "Playwright",
  "Robot Framework",
  "JMeter",
  "k6",
  "Locust",
  "REST API",
  "Grafana",
  "InfluxDB",
  "Azure",
  "GitHub Actions",
  "DeepEval",
  "Langfuse",
  "garak",
  "RAG",
  "LLM",
  "Docker",
];

export default function Marquee() {
  const doubled = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span className="marquee-item" key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
