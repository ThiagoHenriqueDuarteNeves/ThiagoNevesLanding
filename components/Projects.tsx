import SectionHeading from "./SectionHeading";

const projects = [
  {
    name: "ForgeSDLC",
    desc: "Pipeline multi-agente que gera cenários BDD a partir de requisitos (FastAPI, Next.js, Postgres/pgvector). CI completo: lint, testes unitários (pytest, Vitest), contrato OpenAPI, avaliação offline de modelo (DeepEval) com tracing (Langfuse) e red team de prompt injection (garak).",
    tags: ["FastAPI", "Next.js", "pgvector", "GitHub Actions", "DeepEval", "Langfuse", "garak"],
  },
  {
    name: "FOTON",
    desc: "Agente de automação de navegador; o LLM atua como camada de decisão sobre um harness determinístico, visando confiabilidade e self-healing.",
    tags: ["LLM", "Playwright", "Harness Determinístico"],
  },
  {
    name: "AcuraciaOCR",
    desc: "Validador em Python que mede precisão estatística (WER/CER) da saída de modelos sobre documentos digitalizados.",
    tags: ["Python", "WER", "CER"],
  },
  {
    name: "Projeto-Aurora",
    desc: "Sistema híbrido RAG/GraphRAG (Qdrant, memória semântica, React front end) com pipeline CI de qualidade (testes, cobertura, Gitleaks, Trivy) e deploy gateado.",
    tags: ["RAG", "GraphRAG", "Qdrant", "React", "Gitleaks", "Trivy"],
  },
  {
    name: "saucedemo-e2e",
    desc: "Framework de regressão E2E em Playwright, TypeScript e Page Object Model.",
    tags: ["Playwright", "TypeScript", "Page Object Model"],
  },
  {
    name: "Gerador de Massa de Dados",
    desc: "Aplicação desktop (Electron) que gera dados de teste realistas com identificadores (CPF/CNPJ) de dígitos verificadores válidos.",
    tags: ["Electron", "CPF", "CNPJ"],
  },
  {
    name: "Chatbot com memória RAG/GraphRAG",
    desc: "Arquitetura de agente conversacional com memória híbrida, construída e iterada ponta a ponta.",
    tags: ["RAG", "GraphRAG"],
  },
  {
    name: "Voice Interface (VUI)",
    desc: "Validação de interfaces de voz usando STT (Speech-to-Text) e XTTS.",
    tags: ["STT", "XTTS"],
  },
  {
    name: "Automatic Grading MVP",
    desc: "Protótipo para validar respostas abertas usando NLP combinada com regras de negócio.",
    tags: ["NLP", "Regras de Negócio"],
  },
  {
    name: "Local CI/CD",
    desc: "Validação de pipelines de teste via GitHub Actions (ACT) para feedback rápido.",
    tags: ["GitHub Actions", "ACT"],
  },
];

export default function Projects() {
  return (
    <section id="projetos" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Portfólio"
          title="Projetos"
          sub="Projetos de QA e Engenharia de Qualidade, incluindo IA aplicada."
        />
        <div className="grid grid-3">
          {projects.map((p) => (
            <div className="card" key={p.name}>
              <h3 className="card-title">{p.name}</h3>
              <p className="card-text">{p.desc}</p>
              <div className="tags">
                {p.tags.map((t) => (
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
