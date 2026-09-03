"use client";

import { useEffect, useState } from "react";

const skills = [
  "Java",
  "Spring Boot",
  "Angular",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "NestJS",
  "Laravel",
  "Python",
  "MySQL",
  "PostgreSQL",
  "Git",
  "Docker",
];

const projects = [
  {
    number: "01",
    title: "AI JOB APPLICATION TRACKER",
    description:
      "An intelligent platform for managing job applications, tracking opportunities and providing AI-powered assistance.",
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "AI"],
    github: "https://github.com/",
    demo: "#",
  },
  {
    number: "02",
    title: "INVOICE MANAGEMENT SYSTEM",
    description:
      "A full-stack invoice management platform with authentication, roles, workflow management, reclamations and activity tracking.",
    technologies: ["React", "Laravel", "MySQL", "Sanctum"],
    github: "https://github.com/",
    demo: "#",
  },
  {
    number: "03",
    title: "FOOD DELIVERY PLATFORM",
    description:
      "A food delivery ecosystem designed with modern web and microservice architecture.",
    technologies: ["Spring Boot", "Angular", "Microservices"],
    github: "https://github.com/",
    demo: "#",
  },
  {
    number: "04",
    title: "SPRING BOOT XML GENERATOR",
    description:
      "A software engineering project focused on generating and validating XML structures through a Spring-based application.",
    technologies: ["Java", "Spring Boot", "XML"],
    github: "https://github.com/",
    demo: "#",
  },
];

function MatrixRain() {
  const [columns, setColumns] = useState<string[]>([]);

  useEffect(() => {
    const chars =
      "01アイウエオカキクケコサシスセソABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const generated = Array.from({ length: 80 }, () =>
      Array.from({ length: 25 }, () =>
        chars[Math.floor(Math.random() * chars.length)]
      ).join("")
    );

    setColumns(generated);
  }, []);

  return (
    <div className="matrix-background" aria-hidden="true">
      {columns.map((column, index) => (
        <span
          key={index}
          className="matrix-column"
          style={{
            left: `${index * 1.3}%`,
            animationDelay: `${(index % 12) * -0.7}s`,
            animationDuration: `${5 + (index % 7)}s`,
          }}
        >
          {column}
        </span>
      ))}
    </div>
  );
}

function TerminalText() {
  const [text, setText] = useState("");
  const fullText = "SOFTWARE ENGINEER";

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;

      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <span>
      {text}
      <span className="cursor">_</span>
    </span>
  );
}

function SectionTitle({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="section-title">
      <span>{number}</span>
      <h2>{title}</h2>
      <div className="section-line" />
    </div>
  );
}

export default function Home() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main>
      <MatrixRain />

      <div className="scanlines" />

      <nav className="navbar">
        <button
          className="logo"
          onClick={() => scrollTo("home")}
          aria-label="Go to home"
        >
          <span>&lt;</span>SA<span>/&gt;</span>
        </button>

        <div className="nav-links">
          <button onClick={() => scrollTo("about")}>ABOUT</button>
          <button onClick={() => scrollTo("skills")}>SKILLS</button>
          <button onClick={() => scrollTo("projects")}>PROJECTS</button>
          <button onClick={() => scrollTo("contact")}>CONTACT</button>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-terminal">
          <span className="terminal-green">root@selim:~$</span>{" "}
          ./initialize_portfolio.sh
        </div>

        <div className="hero-content">
          <p className="system-status">
            <span className="status-dot" /> SYSTEM ONLINE
          </p>

          <p className="hello">
            &gt; HELLO, WORLD.
          </p>

          <h1>
            SELIM
            <br />
            <span>ABBES</span>
          </h1>

          <div className="hero-role">
            <span>&gt; </span>
            <TerminalText />
          </div>

          <p className="hero-description">
            I build modern, scalable and intelligent applications
            using cutting-edge technologies.
          </p>

          <div className="hero-buttons">
            <button
              className="matrix-button primary"
              onClick={() => scrollTo("projects")}
            >
              [ VIEW PROJECTS ]
            </button>

            <button
              className="matrix-button"
              onClick={() => scrollTo("contact")}
            >
              [ CONTACT ME ]
            </button>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/slimabbes01"
              target="_blank"
              rel="noopener noreferrer"
            >
              GITHUB ↗
            </a>

            <a
              href="https://www.linkedin.com/in/selim-abbes/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LINKEDIN ↗
            </a>
          </div>
        </div>

        <div className="scroll-indicator">
          <span>SCROLL_TO_EXPLORE</span>
          <span>↓</span>
        </div>
      </section>

      <section id="about" className="section">
        <SectionTitle number="01" title="ABOUT_ME" />

        <div className="about-grid">
          <div className="terminal-window">
            <div className="terminal-header">
              <span className="terminal-dot" />
              <span className="terminal-dot" />
              <span className="terminal-dot" />
              <span className="terminal-name">
                selim@portfolio: ~/about
              </span>
            </div>

            <div className="terminal-body">
              <p>
                <span className="green">$</span> whoami
              </p>

              <p className="terminal-output">
                Software Engineer & Full-Stack Developer
              </p>

              <p>
                <span className="green">$</span> cat about.txt
              </p>

              <p className="terminal-output">
                I&apos;m a software engineering graduate passionate
                about developing web applications, backend systems
                and intelligent software solutions.
              </p>

              <p className="terminal-output">
                My main focus is transforming ideas into clean,
                scalable and maintainable software.
              </p>

              <p>
                <span className="green">$</span>{" "}
                <span className="cursor">_</span>
              </p>
            </div>
          </div>

          <div className="about-info">
            <div className="info-card">
              <span className="info-number">01</span>
              <div>
                <h3>FULL-STACK</h3>
                <p>
                  Frontend and backend development with modern
                  frameworks and architectures.
                </p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-number">02</span>
              <div>
                <h3>PROBLEM SOLVER</h3>
                <p>
                  I enjoy breaking complex problems into simple,
                  maintainable solutions.
                </p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-number">03</span>
              <div>
                <h3>CONTINUOUS LEARNING</h3>
                <p>
                  Always exploring new technologies, architectures
                  and development practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <SectionTitle number="02" title="TECH_STACK" />

        <div className="skills-container">
          <div className="skills-intro">
            <p className="green">&gt; technologies --list</p>
            <p>
              My current development toolbox includes frontend,
              backend, databases and development tools.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span className="skill-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="skill-symbol">&gt;_</span>

                <span className="skill-name">{skill}</span>

                <span className="skill-arrow">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <SectionTitle number="03" title="PROJECTS" />

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">
                  PROJECT_{project.number}
                </span>

                <span className="project-symbol">[+]</span>
              </div>

              <h3>{project.title}</h3>

              <div className="project-line" />

              <p>{project.description}</p>

              <div className="tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GITHUB ↗
                </a>

                <a href={project.demo}>LIVE_DEMO ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section">
        <SectionTitle number="04" title="JOURNEY" />

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-year">2026</div>
            <div className="timeline-dot" />
            <div className="timeline-content">
              <span>CAREER</span>
              <h3>SOFTWARE ENGINEERING</h3>
              <p>
                Building full-stack applications and exploring
                modern software engineering technologies.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-year">2025</div>
            <div className="timeline-dot" />
            <div className="timeline-content">
              <span>PROJECTS</span>
              <h3>SOFTWARE DEVELOPMENT</h3>
              <p>
                Developed applications using Java, Spring Boot,
                Angular, React and other technologies.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-year">2018+</div>
            <div className="timeline-dot" />
            <div className="timeline-content">
              <span>EDUCATION</span>
              <h3>SOFTWARE ENGINEERING</h3>
              <p>
                Engineering studies focused on software development,
                distributed applications and computer science.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <SectionTitle number="05" title="CONTACT" />

        <div className="contact-container">
          <div className="contact-terminal">
            <p>
              <span className="green">$</span> ./connect.sh
            </p>

            <h2>
              LET&apos;S BUILD
              <br />
              SOMETHING <span>GREAT.</span>
            </h2>

            <p className="contact-description">
              Have a project, opportunity or idea?
              Let&apos;s connect.
            </p>

          
          </div>

          <div className="contact-info">
            <a href="mailto:selimabbesss@gmail.com">
              <span>EMAIL</span>
              selimabbesss@gmail.com
            </a>

            <a
              href="https://github.com/slimabbes01"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GITHUB</span>
              github.com/slimabbes01
            </a>

            <a
              href="https://www.linkedin.com/in/selim-abbes/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>LINKEDIN</span>
              linkedin.com/in/selim-abbes/
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div>
          <span className="green">&gt;</span> SYSTEM_STATUS:
          <span className="online"> ONLINE</span>
        </div>

        <div>© {new Date().getFullYear()} SELIM ABBES</div>

        <div>
          BUILT_WITH <span className="green">♥</span> & CODE
        </div>
      </footer>
    </main>
  );
}