export default function Hero() {
  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> Hello, I&apos;m Boshko</p>
        <h1 id="hero-title">Curious mind.<br /><em>Builder at heart.</em></h1>
        <p className="hero-lead">
          I&apos;m Boshko Tarchugovski, an engineering student who enjoys turning ideas into useful things.
          I&apos;m learning, experimenting, and building one project at a time.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#work">Explore my work <span aria-hidden="true">↗</span></a>
          <a className="button text-button" href="#about">A little about me <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-note">Based in North Macedonia · Open to learning and collaboration</p>
      </div>
      <div className="portrait-wrap">
        <div className="portrait" role="img" aria-label="Portrait photo placeholder for Boshko">
          <span className="portrait-initials" aria-hidden="true">BT</span>
          <span className="portrait-caption">YOUR PHOTO HERE</span>
        </div>
        <span className="portrait-orbit orbit-one" aria-hidden="true">✳</span>
        <span className="portrait-orbit orbit-two" aria-hidden="true">✦</span>
      </div>
    </section>
  );
}
