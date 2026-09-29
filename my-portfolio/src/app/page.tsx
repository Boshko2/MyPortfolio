import Header from "@/components/Header";
import Hero from "@/components/hero";
import ProjectSlider from "@/components/ProjectSlider";

const skillGroups = [
  { title: "Front-end", items: ["React", "Next.js", "TypeScript", "HTML5", "CSS3 / SCSS", "Bootstrap"] },
  { title: "Tools & platforms", items: ["Git", "Firebase", "WordPress", "REST APIs", "JSON Server"] },
];
const experience = [
  { role: "Sales Associate", company: "Anhoch", period: "Apr 2026 – Jun 2026", description: "Helped customers choose computers, components, and electronics based on their needs, while supporting sales and product presentation." },
  { role: "Junior Developer / Analyst", company: "Feydom", period: "Dec 2021 – Jan 2023", description: "Optimized website images, analyzed user journeys and traffic, managed content and data, and prepared e-commerce analytics reports." },
];
const education = [
  { school: "Brainster Academy", study: "Front-end Programming Training", period: "Sep 2024 – Oct 2025" },
  { school: "Faculty of Computer Science and Engineering (FINKI)", study: "Application of E-Technologies · Ongoing", period: "2014 – present" },
  { school: "Semos Education", study: "JavaScript Training", period: "Mar 2018 – Oct 2018" },
  { school: "SUGS Vlado Tasevski", study: "Electronics and Telecommunications Technician", period: "2010 – 2014" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section id="about" className="section section-alt">
          <div className="wrap about-grid">
            <div><p className="section-kicker">01 / About me</p><h2 className="section-heading">Building for the web.<br />Learning every day.</h2></div>
            <div>
              <p className="about-copy">I&apos;m a front-end developer with hands-on experience in React, Next.js, TypeScript, HTML, and CSS. I care about responsive interfaces, web performance, and solving technical problems with a clear, practical approach.</p>
              <p className="about-copy">My background also includes data analysis, web optimization, and customer support. I&apos;m continuing my studies in Application of E-Technologies at FINKI.</p>
              <div className="chips" aria-label="Focus areas">{["Responsive design", "Web optimization", "Data analysis", "Problem solving"].map((item) => <span className="chip" key={item}>{item}</span>)}</div>
            </div>
          </div>
        </section>
        <section id="work" className="section">
          <div className="wrap">
            <p className="section-kicker">02 / Selected work</p><h2 className="section-heading">Projects I&apos;ve built</h2>
            <p className="section-intro">Front-end projects completed during my Brainster Academy training. Browse them with the arrows or dots.</p>
            <ProjectSlider />
          </div>
        </section>
        <section id="skills" className="section section-alt">
          <div className="wrap">
            <p className="section-kicker">03 / Toolkit</p><h2 className="section-heading">Skills &amp; tools</h2>
            <div className="skill-grid">{skillGroups.map((group) => <div className="card" key={group.title}><h3>{group.title}</h3><div className="chips">{group.items.map((item) => <span className="chip" key={item}>{item}</span>)}</div></div>)}</div>
          </div>
        </section>
        <section id="experience" className="section">
          <div className="wrap">
            <p className="section-kicker">04 / Experience</p><h2 className="section-heading">Where I&apos;ve worked</h2>
            <div className="timeline">{experience.map((job) => <article className="timeline-item" key={job.company}><div><span className="timeline-period">{job.period}</span><h3>{job.role}</h3><p className="timeline-company">{job.company}</p></div><p>{job.description}</p></article>)}</div>
          </div>
        </section>
        <section id="education" className="section section-alt">
          <div className="wrap">
            <p className="section-kicker">05 / Education</p><h2 className="section-heading">Learning journey</h2>
            <div className="education-grid">{education.map((entry) => <article className="card" key={entry.school}><span className="project-label">{entry.period}</span><h3>{entry.school}</h3><p>{entry.study}</p></article>)}</div>
          </div>
        </section>
        <section id="hobbies" className="section">
          <div className="wrap">
            <p className="section-kicker">06 / Beyond work</p><h2 className="section-heading">What keeps me curious</h2>
            <div className="cards">
              <article className="card"><span className="card-icon" aria-hidden="true">&lt;/&gt;</span><h3>Programming</h3><p>Experimenting with new ideas and learning by building.</p></article>
              <article className="card"><span className="card-icon" aria-hidden="true">◈</span><h3>Technology</h3><p>Exploring computers, systems, and the details behind how they work.</p></article>
              <article className="card"><span className="card-icon" aria-hidden="true">✧</span><h3>Anime &amp; stories</h3><p>Enjoying imaginative worlds, characters, and creative storytelling.</p></article>
            </div>
            <p className="language-note">Languages: Macedonian (native) · English (intermediate)</p>
          </div>
        </section>
        <section id="contact" className="section">
          <div className="wrap contact-panel">
            <div>
              <p className="section-kicker">07 / Contact</p>
              <h2 className="section-heading">Let&apos;s connect.</h2>
              <p>Have a project in mind or want to say hello? Reach me by email, or connect with me on LinkedIn and GitHub.</p>
              <div className="contact-links">
                <a href="https://www.linkedin.com/in/boshko-tarchugovski" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                <a href="https://github.com/Boshko2" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              </div>
            </div>
            <a className="button" href="mailto:btarchugovski@protonmail.com">Email me <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <footer><div className="wrap footer-inner"><span>© {new Date().getFullYear()} Boshko Tarchugovski</span><span>Built with curiosity.</span></div></footer>
    </>
  );
}
