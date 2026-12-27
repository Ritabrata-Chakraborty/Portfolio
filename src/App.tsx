import { useEffect, useState } from "react";
import { portfolioData as data } from "./data";
import {
  FilteredList,
  ImagePreview,
  Photo,
  ResourceLinks,
  Section,
} from "./components/Portfolio";
import { ThemeToggle } from "./components/ThemePanel";
import type { Experience } from "./types";

function groupBy<T>(items: T[], key: (item: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const id = key(item);
    const group = groups.get(id) ?? [];
    group.push(item);
    groups.set(id, group);
  }
  return groups;
}

const navigation = [
  ["about", "About"],
  ["publications", "Publications"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["achievements", "Recognition"],
  ["blogs", "Writing"],
  ["skills", "Skills"],
];
const profileLinks = [
  ["googleScholar", "Google Scholar"],
  ["github", "GitHub"],
  ["linkedin", "LinkedIn"],
  ["alphaXiv", "alphaXiv"],
] as const;
const publications = data.publications.filter(
  (item) => item.role !== "Peer Reviewer",
);
const reviews = groupBy(
  data.publications.filter((item) => item.role === "Peer Reviewer"),
  (item) => item.shortVenue,
);
const experiences = groupBy(
  data.experience as Experience[],
  (item) => item.group ?? item.institution + item.role + item.duration,
);

function ProjectList({ projects }: Pick<Experience, "projects">) {
  return (
    <ul className="experience-projects">
      {projects.map((project) => (
        <li key={project.title}>
          <span>{project.title}</span>
          {project.bullets && (
            <ul>
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

function Supervisors({ people }: { people: Experience["supervisors"] }) {
  return (
    <p className="supervisors">
      {people.map((person, index) => (
        <span key={person.link}>
          {index > 0 && " & "}
          <a href={person.link} target="_blank" rel="noreferrer">
            {person.name}
          </a>
        </span>
      ))}
    </p>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");
  const info = data.personalInfo;
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-10% 0px -70% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#about">
            {info.name}
            <span>{info.role}</span>
          </a>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Menu
          </button>
          <nav
            id="main-navigation"
            aria-label="Main navigation"
            className={menuOpen ? "open" : ""}
          >
            {navigation.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? "active" : ""}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>
      <main id="main">
        <section id="about" className="page-section about-section">
          <div className="hero wrap">
            <div className="hero-copy">
              <p className="eyebrow">{info.affiliation}</p>
              <h1>
                {info.name.split(" ").map((name, index) => (
                  <span key={name}>
                    {index > 0 && <br />}
                    {name}
                  </span>
                ))}
                <span className="name-period">.</span>
              </h1>
              <p className="hero-role">{info.role}</p>
              <p className="hero-intro">{info.intro}</p>
              <div className="hero-actions">
                <a
                  className="button solid"
                  href={info.cv}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Curriculum Vitae
                </a>
              </div>
              <div className="social-links">
                {profileLinks.map(([key, label]) => (
                  <a
                    key={key}
                    href={info[key]}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <figure className="portrait">
              <div className="portrait-frame">
                <Photo image={info.image} alt={info.name} eager />
              </div>
              <figcaption>
                {info.name}
                <span>{info.location}</span>
              </figcaption>
            </figure>
            <div className="about-note">
              <span className="eyebrow">A little more about me</span>
              <p>{info.about}</p>
            </div>
          </div>
        </section>
        <Section
          id="publications"
          kicker="Research output"
          title="Publications & Peer Review"
        >
          <FilteredList
            items={publications}
            categories={(item) => [item.type]}
            noun="work"
            className="publication-list"
            render={(pub) => (
              <article className="publication" key={pub.title}>
                {pub.image && (
                  <div className="paper-image">
                    <ImagePreview image={pub.image} title={pub.title} />
                  </div>
                )}
                <div className="paper-body">
                  <div className="paper-topline">
                    <span>
                      {pub.type} · {pub.year}
                    </span>
                    <span className="venue-short">{pub.shortVenue}</span>
                  </div>
                  <h3>{pub.title}</h3>
                  <p className="authors">{pub.authors}</p>
                  <p className="venue">{pub.venue !== "-" && pub.venue}</p>
                  <p className="publication-status">{pub.status}</p>
                  <ResourceLinks links={pub.links} />
                </div>
              </article>
            )}
          />
          <div className="peer-review-block">
            <h3 className="column-title">Peer Review</h3>
            <div className="peer-review-grid">
              {Array.from(reviews, ([venue, items]) => (
                <details className="review-service" key={venue}>
                  <summary>
                    <span>
                      {venue} ·{" "}
                      {[...new Set(items.map((item) => item.year))]
                        .sort()
                        .reverse()
                        .join(" · ")}
                    </span>
                    <span>Peer Review</span>
                  </summary>
                  <ul>
                    {items.map((item) => (
                      <li key={item.title}>{item.title}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </Section>
        <Section
          id="projects"
          kicker="From ideas to implementations"
          title="Projects"
        >
          <FilteredList
            items={data.projects}
            categories={(item) => item.tags ?? []}
            order={["Robotics", "Vision"]}
            noun="project"
            className="project-grid"
            render={(project) => (
              <article className="project-card" key={project.title}>
                <div className="project-image">
                  <ImagePreview image={project.image} title={project.title} />
                </div>
                <div className="project-copy">
                  <p className="project-tags">{project.tags?.join(" / ")}</p>
                  <h3>{project.title}</h3>
                  <ResourceLinks links={project.links} />
                </div>
              </article>
            )}
          />
        </Section>
        <Section
          id="experience"
          kicker="Research & industry"
          title="Experience"
        >
          <div className="experience-list">
            {Array.from(experiences, ([key, roles]) => {
              const first = roles[0];
              return (
                <article className="experience-row" key={key}>
                  <div className="experience-date">
                    {first.groupDuration ?? first.duration}
                    <span>{first.location}</span>
                  </div>
                  <div className="org-logo">
                    <Photo image={first.image} alt={first.institution} />
                  </div>
                  <div className="experience-body">
                    <p className="role-label">{first.role}</p>
                    <h3>
                      <a
                        href={first.institutionLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {first.institution}
                      </a>
                    </h3>
                    {roles.map((role) => (
                      <div
                        key={role.duration + role.supervisors[0]?.name}
                        className={roles.length > 1 ? "supervisor-group" : ""}
                      >
                        <div className="supervisor-heading">
                          <Supervisors people={role.supervisors} />
                          {roles.length > 1 && <span>{role.duration}</span>}
                        </div>
                        <ProjectList projects={role.projects} />
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </Section>
        <Section id="education" kicker="Academic background" title="Education">
          <div className="education-grid">
            {data.education.map((edu) => (
              <article className="education-card" key={edu.institution}>
                <div className="education-top">
                  <div className="org-logo">
                    <Photo image={edu.image} alt={edu.institution} />
                  </div>
                  <p>
                    {edu.duration}
                    <br />
                    <span>{edu.location}</span>
                  </p>
                </div>
                <h3>
                  <a
                    href={edu.institutionLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {edu.institution}
                  </a>
                </h3>
                <p className="degree">{edu.degree}</p>
                <p className="gpa">CGPA: {edu.gpa}</p>
                <ul>
                  {edu.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>
        <Section
          id="achievements"
          kicker="Along the way"
          title="Recognition & Service"
        >
          <div className="recognition-grid">
            <div>
              <h3 className="column-title">Achievements</h3>
              {data.achievements.map((award) => (
                <article className="achievement" key={award.title}>
                  <span className="award-year">{award.year}</span>
                  <div>
                    <h3>{award.title}</h3>
                    <p>{award.organizer}</p>
                    <ResourceLinks links={award.links} />
                  </div>
                </article>
              ))}
            </div>
            <aside>
              <h3 className="column-title">Service & Volunteering</h3>
              {data.service.map((item) => (
                <article className="service-entry" key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              ))}
            </aside>
          </div>
        </Section>
        <Section id="blogs" kicker="Writing" title="From the Engineering Desk">
          <div className="writing-grid">
            {data.blogs.map((blog) => (
              <a
                className="blog-card"
                href={blog.link}
                key={blog.link}
                target="_blank"
                rel="noreferrer"
              >
                <div className="blog-image">
                  <Photo image={blog.image} alt={blog.title} />
                </div>
                <div className="blog-copy">
                  <span className="eyebrow">{blog.publisher}</span>
                  <h3>{blog.title}</h3>
                  <p>{blog.description}</p>
                  <span className="read-link">Read the article</span>
                </div>
              </a>
            ))}
          </div>
        </Section>
        <Section
          id="skills"
          kicker="Tools & foundations"
          title="Technical Skills"
        >
          <div className="skills-grid">
            {data.skills.map((group) => (
              <article className="skill-group" key={group.category}>
                <h3>{group.category}</h3>
                <ul className="skill-tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>
      </main>
      <footer className="footer wrap">
        <span>
          © {new Date().getFullYear()} {info.name}
        </span>
        <span>Robotics · Perception · Learning</span>
        <a href="#about">Back to top</a>
      </footer>
    </>
  );
}
