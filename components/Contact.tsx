import SectionHeading from "./SectionHeading";

const items = [
  { icon: "✉️", title: "E-mail", value: "thiagoduarteneves@hotmail.com", href: "mailto:thiagoduarteneves@hotmail.com" },
  { icon: "☎️", title: "Telefone", value: "+55 (21) 96550-4784", href: "tel:+5521965504784" },
  { icon: "🔗", title: "LinkedIn", value: "linkedin.com/in/thiagoduarteneves", href: "https://www.linkedin.com/in/thiagoduarteneves" },
  { icon: "🐙", title: "GitHub", value: "github.com/ThiagoHenriqueDuarteNeves", href: "https://github.com/ThiagoHenriqueDuarteNeves" },
  { icon: "📍", title: "Localização", value: "Rio de Janeiro, RJ, Brasil", href: "" },
  { icon: "📄", title: "Currículo", value: "Currículo em PDF", href: "/cvs/ResumeThiagoNevesEng.pdf" },
];

export default function Contact() {
  return (
    <section id="contato" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Contato"
          title="Contato"
          sub="Vamos conversar sobre qualidade e IA aplicada à qualidade?"
        />
        <div className="contact-grid">
          {items.map((item) => (
            <div className="contact-item" key={item.title}>
              <span className="contact-icon">{item.icon}</span>
              {item.href ? (
                <a href={item.href}>
                  <div className="contact-title">{item.title}</div>
                  <div className="contact-value">{item.value}</div>
                </a>
              ) : (
                <div>
                  <div className="contact-title">{item.title}</div>
                  <div className="contact-value">{item.value}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
