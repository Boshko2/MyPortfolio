export default function Hero() {
  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-title">
      <div className="portrait-wrap">
        <div className="portrait" role="img" aria-label="Circular portrait photo placeholder for Boshko">
          <span className="portrait-initials" aria-hidden="true">BT</span>
          <span className="portrait-caption">ADD YOUR PHOTO</span>
        </div>
        <span className="portrait-orbit orbit-one" aria-hidden="true">✳</span>
        <span className="portrait-orbit orbit-two" aria-hidden="true">✦</span>
      </div>
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> Front-end developer</p>
        <h1 id="hero-title">Boshko<br /><em>Tarchugovski.</em></h1>
        <p className="hero-lead">I build responsive web experiences with React, Next.js, and TypeScript. I enjoy solving technical challenges and turning thoughtful ideas into useful interfaces.</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">Explore my projects <span aria-hidden="true">↗</span></a>
          <a className="button text-button" href="#contact">Get in touch <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-note">Front-end development · Web optimization · Problem solving</p>
      </div>
    </section>
  );
}
