import SectionHeading from "./SectionHeading";

const items = [
  {
    period: "ago/2020 – mai/2021",
    title: "Serviço de Testes de Sistemas e Aplicações",
    org: "Fundação Cesgranrio",
    list: [
      "Testes manuais e exploratórios da plataforma Enem Digital (sistema com operação e segurança próprias, dimensionado para ~100 mil participantes).",
      "Atuação como principal barreira de qualidade, identificando ~70% dos defeitos capturados antes da produção.",
      "Reprodução e documentação de issues reportadas durante operações de prova.",
    ],
  },
  {
    period: "mai/2021 – mai/2026",
    title: "Analista de Suporte e Qualidade de Sistemas",
    org: "Fundação Cesgranrio",
    list: [
      "Qualidade de plataformas de inscrição, agendamento e aplicação de provas online (Concurso Nacional Unificado, Caixa Econômica, ANBIMA, PISA, Bradesco) com volumes de milhões de candidatos.",
      "Detecção de ~70% dos defeitos antes da produção em sistemas críticos.",
      "Validação de contratos REST (front-end, API .NET e banco) e autenticação/autorização via Keycloak (papéis e permissões, agendamento, alocação de local/horário).",
      "Performance: cluster distribuído de 5 VMs (Azure) com JMeter, k6 e Locust; até 4 milhões de registros; identificação de erros de indexação e queries pesadas.",
      "Internalização do ambiente de load test (antes terceirizado), reduzindo custo e integrando testes de carga ao ciclo de desenvolvimento.",
      "Automação de regressão (Robot Framework, migrado para Cypress) com sanity/smoke, reduzindo o tempo de regressão.",
      "Suporte N2 e registro de defeitos com evidência (reprodução, captures, logs).",
      "Validação da implementação de criptografia como parte de certificação ISO (2025).",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experiencia" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Experiência"
          title="Experiência"
          sub="Atuação contínua na Fundação Cesgranrio (2020–2026)."
        />
        <div className="timeline">
          {items.map((item) => (
            <div className="timeline-item" key={item.title}>
              <div className="timeline-period">{item.period}</div>
              <h3 className="timeline-title">{item.title}</h3>
              <div className="timeline-org">{item.org}</div>
              <ul className="timeline-list">
                {item.list.map((li, i) => (
                  <li key={i}>{li}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
