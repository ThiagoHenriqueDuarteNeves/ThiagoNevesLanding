const links = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#expertise", label: "Expertise" },
  { href: "#performance", label: "Performance" },
  { href: "#automacao", label: "Automação" },
  { href: "#ia", label: "IA" },
  { href: "#projetos", label: "Projetos" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#inicio" className="nav-logo">
          <span className="nav-logo-dot" />
          Thiago Neves
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
