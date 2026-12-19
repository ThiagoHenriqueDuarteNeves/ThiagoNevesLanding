import SectionHeading from "./SectionHeading";

const highlights = [
  "Cluster de 5 VMs (Azure)",
  "JMeter distribuído, k6, Locust",
  "Até 4.000.000 de registros por execução",
  "Identificação de gargalos e limites de capacidade",
];

export default function Performance() {
  return (
    <section id="performance" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Performance"
          title="Performance & Confiabilidade"
          sub="Ambientes de carga distribuídos em Azure e análise de limites reais."
        />
        <div className="grid grid-2">
          <div className="card">
            <h3 className="card-title">O que faz</h3>
            <p className="card-text">
              Operação de ambientes de carga distribuídos em Azure, com cluster de 5 VMs,
              executando testes de carga com JMeter (distribuído), k6 e Locust. As
              execuções geraram até 4 milhões de registros, expondo erros de indexação,
              queries pesadas e os limites reais de capacidade antes dos picos de demanda.
              Atuei na internalização desse ambiente, anteriormente terceirizado,
              integrando testes de carga ao ciclo de desenvolvimento e aceitação.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Destaques</h3>
            <ul className="timeline-list">
              {highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
