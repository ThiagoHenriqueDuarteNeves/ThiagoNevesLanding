import SectionHeading from "./SectionHeading";

const cards = [
  {
    icon: "⚡",
    title: "Cypress",
    text: "Automação de testes web; suíte de regressão com sanity/smoke, reduzindo o tempo de regressão.",
    tags: ["Cypress", "Sanity", "Smoke"],
  },
  {
    icon: "🎭",
    title: "Playwright",
    text: "Framework E2E com TypeScript e Page Object Model (saucedemo-e2e).",
    tags: ["Playwright", "TypeScript", "Page Object Model"],
  },
  {
    icon: "🤖",
    title: "Robot Framework",
    text: "Automação de regressão de fluxos (inscrições), posterior migração para Cypress.",
    tags: ["Robot Framework"],
  },
  {
    icon: "📦",
    title: "E2E Regression Framework",
    text: "Framework de regressão end-to-end construído sobre Playwright, TypeScript e Page Object Model.",
    tags: ["Playwright", "Page Object Model"],
  },
];

export default function Automation() {
  return (
    <section id="automacao" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Automação"
          title="Automação de Testes"
          sub="Suítes de regressão, sanity e smoke com Cypress, Playwright e Robot Framework."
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
