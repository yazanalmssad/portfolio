import profilBild from "./assets/profilbild.png";

type Project = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  note?: string;
  link?: {
    href: string;
    label: string;
  };
};

const projects: Project[] = [
  {
    title: "StudyAI",
    category: "KI & LLM · Universität",
    description:
      "Eine Webanwendung zur Analyse von Vorlesungsunterlagen mit RAG, semantischer Suche und LLM-Integration entwickelt. Unterstützt Fragen, Zusammenfassungen, Lernkarten und die Klausurvorbereitung.",
    technologies: ["RAG", "Semantische Suche", "LLM", "Webanwendung"],
    link: {
      href: "https://github.com/yazanalmssad/studyAI/",
      label: "Auf GitHub ansehen",
    },
  },
  {
    title: "Ames Housing",
    category: "Data Science · Universität",
    description:
      "Immobilienpreisdaten analysiert und für die Modellierung aufbereitet. Mehrere Machine-Learning-Modelle implementiert, trainiert und anhand ihrer Ergebnisse verglichen.",
    technologies: ["Python", "Datenanalyse", "Machine Learning", "Git"],
    link: {
      href: "https://github.com/yazanalmssad/ames_housing_projekt",
      label: "Auf GitHub ansehen",
    },
  },
  {
    title: "Full-Stack-Webanwendung",
    category: "Web Engineering 2 · Universität",
    description:
      "Eine vollständige Webanwendung von der Konzeption bis zur Fehlerbehebung entwickelt. Benutzeroberfläche und serverseitige Logik verbunden sowie Daten über Schnittstellen verarbeitet und bereitgestellt.",
    technologies: ["TypeScript", "React", "REST APIs", "Git"],
    note: "Universitätsprojekt",
  },
  {
    title: "SSE-Webanwendung",
    category: "Web Engineering 1 · Universität",
    description:
      "Eine Webanwendung mit serverseitiger SSE-Architektur konzipiert und umgesetzt. Echtzeitdaten vom Server an den Browser übertragen und die Frontend-Server-Kommunikation getestet und optimiert.",
    technologies: ["JavaScript", "HTML", "CSS", "SSE"],
    note: "Universitätsprojekt",
  },
  {
    title: "SmartUmrechner",
    category: "Teamprojekt · Privat",
    description:
      "Eine webbasierte Umrechner-Anwendung im Team konzipiert und entwickelt. An Benutzeroberfläche und Anwendungslogik mitgearbeitet und die Zusammenarbeit über Git und GitHub organisiert.",
    technologies: ["Webentwicklung", "UI", "Anwendungslogik", "Git"]
    
  },
  {
    title: "Umrechner-Webanwendung",
    category: "Einzelprojekt · Privat",
    description:
      "Eine eigenständige webbasierte Umrechner-Anwendung mit HTML und CSS entwickelt und anschließend über GitHub Pages veröffentlicht.",
    technologies: ["HTML", "CSS", "GitHub Pages"],
    link: {
      href: "https://yazanalmssad.github.io/umrechner",
      label: "Projekt öffnen",
    },
  },
];

const additionalExperience = [
  {
    title: "Java & MVC",
    description: "Java-Anwendung nach dem MVC-Architekturmuster entwickelt.",
  },
  {
    title: "App-Prototyping",
    description: "Einen interaktiven App-Prototyp gestaltet und ausgearbeitet.",
  },
  {
    title: "Verteilte Systeme",
    description: "Aufgaben und Projekte zu verteilten Anwendungen bearbeitet.",
  },
];

const skills = {
  Programmiersprachen: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
  "Web & Frameworks": [
    "React",
    "FastAPI",
    "Spring Boot",
    "HTML",
    "CSS",
    "REST APIs",
  ],
  Datenbanken: ["PostgreSQL", "MongoDB", "MySQL"],
  "KI & LLM": [
    "RAG",
    "Embeddings",
    "Semantische Suche",
    "LLM-APIs",
    "Prompt Engineering",
    "Gemini API",
  ],
  "Backend & Security": ["SQLAlchemy", "JWT-Authentifizierung"],
  Tools: [
    "Git",
    "GitHub",
    "GitLab",
    "Docker",
    "Visual Studio Code",
  ],
  Grundlagen: ["OOP", "MVC", "UML", "Unit Testing"],
};

const currentYear = new Date().getFullYear();

function App() {
  return (
    <>
      <header className="header">
        <a className="logo" href="#home" aria-label="Zur Startseite">
          Yazan<span>Al Mssad</span>
        </a>

        <nav aria-label="Hauptnavigation">
          <a href="#about">Über mich</a>
          <a href="#projects">Projekte</a>
          <a href="#skills">Skills</a>
        </nav>

        <a className="header-contact" href="#contact">
          Kontakt
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="kicker">Medieninformatik · Berlin</p>
            <h1>Medieninformatik, Webentwicklung &amp; Software Engineering.</h1>
            <p className="hero-description">
              Ich bin Yazan Al Mssad und studiere Medieninformatik an der
              Berliner Hochschule für Technik. Mein zusätzlicher Schwerpunkt
              liegt auf KI-gestützten Anwendungen und Machine Learning.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Projekte ansehen
              </a>
              <a
                className="button button-text"
                href="https://github.com/yazanalmssad"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="portrait-area" aria-label="Porträt von Yazan Al Mssad">
            <div className="portrait-frame">
              <img src={profilBild} alt="Yazan Al Mssad" />
            </div>
            <div className="portrait-note">
              <span>Fokus</span>
              <strong>Web · Software · KI</strong>
            </div>
          </div>

          <p className="scroll-note">Mehr entdecken</p>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-heading">
            <p className="kicker">Über mich</p>
            <p className="section-meta">Was mich antreibt</p>
          </div>

          <div className="about-content">
            <h2>Studium, Projekte und technische Interessen.</h2>
            <div className="about-copy">
              <p>
                Ich studiere Medieninformatik an der Berliner Hochschule für
                Technik. In universitären und privaten Projekten verbinde ich
                saubere technische Umsetzung mit einem Blick für gute
                Nutzererlebnisse.
              </p>
              <p>
                Besonders interessieren mich Webanwendungen, Softwarearchitektur,
                Datenbanken und Machine Learning — vom ersten Konzept bis zum
                funktionierenden Ergebnis.
              </p>
            </div>
          </div>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="section-heading">
            <p className="kicker">Ausgewählte Projekte</p>
            <p className="section-meta">Universität &amp; eigene Ideen</p>
          </div>

          <div className="projects-intro">
            <h2>Gebaut, getestet, gelernt.</h2>
            <p>
              Projekte aus Web Engineering, KI-Anwendungen, Softwareentwicklung
              und Data Science — von der Konzeption bis zur Veröffentlichung.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="tags" aria-label="Verwendete Technologien">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                {project.link ? (
                  <a
                    className="project-link"
                    href={project.link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.link.label}
                  </a>
                ) : project.note ? (
                  <span className="project-link project-link-muted">
                    {project.note}
                  </span>
                ) : null}
              </article>
            ))}
          </div>

          <div className="additional-projects">
            <div className="additional-projects-heading">
              <p className="kicker">Weitere Projekterfahrung</p>
              <p>
                Ergänzende Arbeiten aus Studium und Software Engineering.
              </p>
            </div>
            <div className="additional-projects-list">
              {additionalExperience.map((experience) => (
                <article key={experience.title}>
                  <h3>{experience.title}</h3>
                  <p>{experience.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section-wrap" id="skills">
          <div className="section-heading section-heading-light">
            <p className="kicker">Tech Stack</p>
            <p className="section-meta">Womit ich arbeite</p>
          </div>

          <div className="skills-layout">
            <h2>Technologien und Methoden.</h2>
            <div className="skills-list">
              {Object.entries(skills).map(([category, items]) => (
                <div className="skill-row" key={category}>
                  <h3>{category}</h3>
                  <p>{items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <p className="kicker">Kontakt</p>
          <h2>Kontakt</h2>
          <div className="contact-bottom">
            <a className="contact-mail" href="mailto:almssadyazan0@gmail.com">
              almssadyazan0@gmail.com
            </a>
            <a
              className="contact-github"
              href="https://github.com/yazanalmssad"
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profil
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>© {currentYear} Yazan Al Mssad</p>
        <p>Designed &amp; built in Berlin</p>
      </footer>
    </>
  );
}

export default App;
