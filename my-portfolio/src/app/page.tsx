import Header from "@/components/Header";
import Hero from "@/components/hero";

const interests = [
  { icon: "</>", title: "Programming", description: "Exploring software through hands-on projects, problem solving, and a lot of curiosity." },
  { icon: "◈", title: "Technology", description: "Interested in how computers work, from the code on screen to the systems underneath." },
  { icon: "✧", title: "Anime & stories", description: "A fan of anime and the creative worlds, characters, and ideas behind great stories." },
];

const projects = [
  { number: "01", title: "Project spotlight", description: "Add a project you are proud of, what it does, the tools you used, and a link to its code." },
  { number: "02", title: "Another build", description: "A place for a class assignment, personal experiment, or useful tool you have made." },
  { number: "03", title: "Something in progress", description: "Show what you are learning or building next. Work in progress belongs in a portfolio too." },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section id="about" className="section section-alt">
          <div className="wrap about-grid">
            <div>
              <p className="section-kicker">01 / About me</p>
              <h2 className="section-heading">Always learning.<br />Always making.</h2>
            </div>
            <div>
              <p className="about-copy">
                I&apos;m Boshko, an engineering student with an interest in programming, technology, and understanding how things work. I enjoy taking an idea apart, figuring out the details, and putting it back together as something useful.
              </p>
              <p className="about-copy">This space is a home for my projects, interests, and the things I learn along the way.</p>
              <div className="chips" aria-label="Areas of interest">
                {["Software development", "Problem solving", "Computer systems", "Creative ideas"].map((item) => <span className="chip" key={item}>{item}</span>)}
              </div>
            </div>
          </div>
        </section>
        <section id="work" className="section">
          <div className="wrap">
            <p className="section-kicker">02 / Selected work</p>
            <h2 className="section-heading">Things I&apos;m building</h2>
            <p className="section-intro">These are starter slots for real projects. Replace the descriptions and add links when you are ready to share them.</p>
            <div className="cards">
              {projects.map((project) => (
                <article className="card project-card" key={project.number}>
                  <span className="project-label">Project placeholder / {project.number}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="hobbies" className="section section-alt">
          <div className="wrap">
            <p className="section-kicker">03 / Beyond the keyboard</p>
            <h2 className="section-heading">What keeps me curious</h2>
            <p className="section-intro">A few interests that shape how I think, learn, and spend my time.</p>
            <div className="cards">
              {interests.map((item) => (
                <article className="card" key={item.title}>
                  <span className="card-icon" aria-hidden="true">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="section">
          <div className="wrap contact-panel">
            <div>
              <p className="section-kicker">04 / Say hello</p>
              <h2 className="section-heading">Have an idea? Let&apos;s connect.</h2>
              <p>Find my code and future projects on GitHub. A direct contact method can be added here whenever I choose to share one.</p>
            </div>
            <a className="button" href="https://github.com/Boshko2" target="_blank" rel="noopener noreferrer">Visit GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <footer><div className="wrap footer-inner"><span>© {new Date().getFullYear()} Boshko Tarchugovski</span><span>Built with curiosity.</span></div></footer>
    </>
  );
}
