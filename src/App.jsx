import React, { useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const highlights = [
  { value: "200+", label: "DSA problems solved" },
  { value: "3", label: "Featured projects" },
  { value: "4+", label: "Certifications earned" },
];

const technicalSkills = [
  "C++",
  "Java",
  "JavaScript",
  "PHP",
  "React",
  "Node.js",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Tailwind CSS",
  "REST APIs",
  "Data Structures & Algorithms",
];

const trainingItems = [
  {
    title: "DSA Training",
    text: "Focused training in data structures, algorithms, and problem-solving patterns for coding interviews and technical assessments.",
    href: "https://drive.google.com/file/d/1Qdin0wQhOCxCODZcjl5j3eBP_pY29eDg/view",
    linkLabel: "View training certificate",
  },
];

const projects = [
  {
    title: "SmartCab",
    accent: "Algorithmic Routing",
    description:
      "A route optimization system using Dijkstra's algorithm to improve travel planning efficiency with scalable design thinking.",
    points: [
      "Applied graph algorithms to optimize route selection",
      "Focused on performance, logic clarity, and real-world usability",
      "Designed as a practical solution with strong technical foundations",
    ],
    href: "https://github.com/RashimAggarwal/SmartCab",
  },
  {
    title: "ShopRash",
    accent: "Full-Stack Commerce",
    description:
      "An e-commerce platform built to deliver a smooth user journey with practical full-stack architecture and backend integration.",
    points: [
      "Created a clean shopping flow and structured application layout",
      "Connected frontend experience with backend logic",
      "Emphasized usability and maintainable implementation",
    ],
    href: "https://github.com/RashimAggarwal/ShopRash",
  },
  {
    title: "Weather & Crop Advisory System",
    accent: "Utility Platform",
    description:
      "A project designed to present weather insights and crop-related guidance in a helpful, accessible, and organized format.",
    points: [
      "Focused on clear information delivery for end users",
      "Combined utility-driven features with readable UI structure",
      "Built around practical value and user-centered thinking",
    ],
    href: "https://github.com/RashimAggarwal/Final",
  },
];

const certifications = [
  {
    name: "Oracle GenAI Professional",
    href: "https://drive.google.com/file/d/1mY6iPdYio7UfE1UNd02OzQcEH2w8Nwvl/view",
  },
  {
    name: "Java Programming",
    href: "https://drive.google.com/file/d/1RpD7iEvzqSP3QEyRXnRpPOGYTHL2PJue/view",
  },
  {
    name: "NPTEL Certification",
    href: "https://drive.google.com/file/d/12hVVCrizyPL3Rm63sL5eI3wacNgRZ4ae/view",
  },
  {
    name: "Object-Oriented Programming",
    href: "https://drive.google.com/file/d/1FXbrZUXT_5GWkME9DkDOENjwJ0cfc--5/view",
  },
];

const achievements = [
  "Participated in CodaThon 2025.",
  "Solved 200+ DSA problems to strengthen coding interview readiness.",
  "Built multiple end-to-end projects across algorithms, commerce, and utility domains.",
];

const contactLinks = [
  {
    label: "Email",
    value: "rashimaggarwal07@gmail.com",
    href: "mailto:rashimaggarwal07@gmail.com",
  },
  {
    label: "Phone",
    value: "+91-7658071141",
    href: "tel:+917658071141",
  },
  {
    label: "GitHub",
    value: "github.com/RashimAggarwal",
    href: "https://github.com/RashimAggarwal",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/rashim-aggarwal7",
    href: "https://linkedin.com/in/rashim-aggarwal7",
  },
];

function SectionHeader({ eyebrow, title, text }) {
  return (
    <div className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <p className="section-text">{text}</p> : null}
    </div>
  );
}

function PhotoCard() {
  const [imgSrc, setImgSrc] = useState("/profile-photo.jpg");

  return (
    <div className="portrait-shell">
      <div className="portrait-card">
        {/* <span className="portrait-badge">Passport Size Photo</span> */}
        <img
          src={imgSrc}
          alt="Rashim Aggarwal portrait"
          onError={() => setImgSrc("/hello7.jpg")}
        />
      </div>

      <div className="floating-note note-top">
        <span>Tagline</span>
        <p>Full-stack developer building thoughtful products with strong DSA foundations.</p>
      </div>

      <div className="floating-note note-bottom">
        <span>Placement Focus</span>
        <p>Clean development, dependable execution, and recruiter-friendly project delivery.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="page-shell">
      <div className="bg-orb bg-orb-left" />
      <div className="bg-orb bg-orb-right" />

      <header className="topbar">
        <div className="container topbar-inner">
          <a className="brand" href="#home">
            Rashim Aggarwal
          </a>

          <nav className="nav">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Placement Portfolio</p>
              <h1>Full-Stack Developer ready to contribute with strong logic, modern web skills, and dependable execution.</h1>
              <p className="hero-text">
                I am a Computer Science student at Lovely Professional University with a strong interest in full-stack
                development, scalable applications, and problem solving through Data Structures and Algorithms.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="/Placement_cv.pdf" download>
                  Download CV
                </a>
                <a className="button button-secondary" href="#projects">
                  View Projects
                </a>
              </div>

              <div className="hero-panels">
                <div className="info-panel intro-panel">
                  <span className="panel-label">Tagline</span>
                  <p>Building polished, practical, and scalable digital experiences for placement and internship opportunities.</p>
                </div>

                <div className="metrics-grid">
                  {highlights.map((item) => (
                    <div className="metric-card" key={item.label}>
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <PhotoCard />
          </div>
        </section>

        <section id="about" className="section">
          <div className="container about-grid">
            <div>
              <SectionHeader
                eyebrow="About Me"
                title="A placement-ready profile shaped by hands-on building and consistent problem solving."
                text="I enjoy creating projects that balance logic, usability, and structure. My focus is on writing clean solutions, learning continuously, and contributing effectively in collaborative development environments."
              />
            </div>

            <div className="info-panel about-card">
              <span className="panel-label">What I Bring</span>
              <ul className="check-list">
                <li>Strong foundation in DSA and coding problem solving</li>
                <li>Hands-on project experience in full-stack web development</li>
                <li>Adaptable, consistent, and eager to learn in real work environments</li>
                <li>Comfortable building practical solutions with user-friendly interfaces</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container">
            <SectionHeader
              eyebrow="Skills, Experience, Internship, Training"
              title="Technical skills and training that match my CV."
              text="This section now includes only the details that are supported by your CV."
            />

            <div className="skills-grid">
              <article className="info-panel">
                <span className="panel-label">Technical Skills</span>
                <div className="tag-grid">
                  {technicalSkills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>

              <article className="info-panel">
                <span className="panel-label">Training</span>
                <div className="stack-list">
                  {trainingItems.map((item) => (
                    <div className="timeline-card" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.linkLabel}
                      </a>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <SectionHeader
              eyebrow="Projects"
              title="Projects that reflect my technical thinking and implementation style."
            />

            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <span className="project-accent">{project.accent}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="project-points">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    View project
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications" className="section">
          <div className="container">
            <SectionHeader
              eyebrow="Certifications"
              title="Credentials that reinforce continuous technical learning."
            />

            <div className="certificate-grid">
              {certifications.map((item) => (
                <article className="info-panel certificate-card" key={item.name}>
                  <h3>{item.name}</h3>
                  <a href={item.href} target="_blank" rel="noreferrer">
                    View certificate
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="achievements" className="section">
          <div className="container split-grid">
            <article className="info-panel">
              <SectionHeader
                eyebrow="Achievements"
                title="Highlights that show consistency, curiosity, and growth."
              />
              <ul className="achievement-list">
                {achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="cta-card">
              <p className="eyebrow">Downloadable CV</p>
              <h3>Keep my resume one click away during placement shortlisting.</h3>
              <p>
                Recruiters and hiring teams can quickly download my latest CV directly from the portfolio.
              </p>
              <a className="button button-primary" href="/Placement_cv.pdf" download>
                Download Resume
              </a>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div>
              <SectionHeader
                eyebrow="Contact Details"
                title="Open to placement opportunities, internships, and meaningful collaborations."
                text="If my profile matches your requirement, I would be glad to connect."
              />
            </div>

            <div className="info-panel contact-card">
              {contactLinks.map((item) => (
                <a key={item.label} className="contact-row" href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
