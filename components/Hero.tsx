import Reveal from "./Reveal";

const stats = [
  { value: "5+", label: "anos de experiência" },
  { value: "~70%", label: "de defeitos identificados antes da produção" },
  { value: "4.000.000", label: "de registros em load tests" },
  { value: "5", label: "VMs em Azure (cluster de carga)" },
];

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-inner">
        <span className="hero-badge">QA Engineer / SDET — 5+ anos de experiência</span>
        <h1 className="hero-title">
          Qualidade de Software e Soluções em <span className="grad">Inteligência Artificial</span>
        </h1>
        <p className="hero-sub">
          Landing page da Thiago Neves — qualidade de software e soluções em IA.
        </p>
        <div className="hero-actions">
          <a href="#projetos" className="btn btn-primary">Ver projetos</a>
          <a href="/cvs/ResumeThiagoNevesEng.pdf" className="btn btn-ghost">Baixar currículo</a>
        </div>
        <Reveal className="hero-profile">
          <img src="/images/profile.jpg" alt="Thiago Henrique Duarte Neves" className="hero-profile-img" />
          <div>
            <div className="hero-profile-name">Thiago Henrique Duarte Neves</div>
            <div className="hero-profile-role">QA Engineer / SDET</div>
            <div className="hero-profile-meta">
              <span>Rio de Janeiro, RJ</span>
              <span>+55 (21) 96550-4784</span>
              <span>thiagoduarteneves@hotmail.com</span>
            </div>
          </div>
        </Reveal>
        <div className="hero-stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
