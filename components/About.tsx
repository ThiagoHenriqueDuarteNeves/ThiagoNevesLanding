import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Sobre"
          title="Quem eu sou"
          sub="QA Engineer com mais de 5 anos de experiência em qualidade de software e soluções em inteligência artificial."
        />
        <div className="about-grid">
          <Reveal>
            <p>
              QA Engineer com mais de 5 anos de experiência atuando como porta-voz da
              qualidade em sistemas críticos, identificando aproximadamente 70% dos
              defeitos antes da produção.
            </p>
            <p>
              Especialista em Performance e Reliability Engineering, com experiência em
              internalizar ambientes de load testing, estruturar ambientes distribuídos
              em Azure (VMs) e aplicar automação de testes com Cypress, Playwright e
              Robot Framework.
            </p>
            <p>
              Adaptação a IA aplicada à qualidade: LLMs para geração de casos de teste,
              avaliação de agentes (DeepEval, Langfuse), red teaming (garak), validação
              de OCR (WER/CER) e arquiteturas RAG/GraphRAG.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="about-card">
              <img src="/images/profile.jpg" alt="Thiago Henrique Duarte Neves" />
              <h3>Thiago Henrique Duarte Neves</h3>
              <p>QA Engineer / SDET</p>
              <ul className="about-list">
                <li>Rio de Janeiro, RJ, Brasil</li>
                <li>thiagoduarteneves@hotmail.com</li>
                <li>Bacharelado em IA e ML (em andamento)</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
