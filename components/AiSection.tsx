import SectionHeading from "./SectionHeading";

const cards = [
  {
    icon: "🤖",
    title: "Geração de casos de teste e cenários BDD",
    text: "LLMs geram casos, cenários e casos de borda a partir de requisitos; validação de código gerado por IA com estratégias estruturadas de teste.",
    tags: ["LLM", "BDD", "Casos de borda"],
  },
  {
    icon: "📈",
    title: "Avaliação de agentes de IA",
    text: "DeepEval para avaliação offline, Langfuse para observabilidade e tracing, LangSmith.",
    tags: ["DeepEval", "Langfuse", "LangSmith"],
  },
  {
    icon: "🛡️",
    title: "Red teaming de LLMs",
    text: "garak para probes de prompt injection contra a API de staging.",
    tags: ["garak", "Prompt Injection"],
  },
  {
    icon: "🔍",
    title: "Validação de OCR/vision",
    text: "Ferramenta Python para medir precisão estatística (WER/CER) da saída de modelos sobre documentos digitalizados.",
    tags: ["Python", "WER", "CER"],
  },
  {
    icon: "🧠",
    title: "RAG/GraphRAG",
    text: "Arquiteturas com pgvector, Qdrant, Neo4j, ChromaDB; projetos Projeto-Aurora e chatbot.",
    tags: ["RAG", "GraphRAG", "pgvector", "Qdrant"],
  },
  {
    icon: "🎙️",
    title: "VUI Testing",
    text: "Validação de interfaces de voz usando STT (Speech-to-Text) e XTTS.",
    tags: ["STT", "XTTS"],
  },
  {
    icon: "🗃️",
    title: "Dados de teste com IA",
    text: "Geração inteligente de dados de teste e validação (OCR/SQL).",
    tags: ["IA", "OCR", "SQL"],
  },
];

export default function AiSection() {
  return (
    <section id="ia" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="IA Aplicada à Qualidade"
          title="Inteligência Artificial na Qualidade"
          sub="Uso de LLMs, agentes e métricas de IA para apoiar e validar testes."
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
