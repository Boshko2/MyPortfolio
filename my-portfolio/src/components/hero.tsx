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
        <p className="eyebrow"><span className="status-dot" /> Engineering student · Builder</p>
        <h1 id="hero-title">Boshko<br /><em>Tarchugovski.</em></h1>
        <p className="hero-lead">I enjoy programming, understanding how technology works, and turning ideas into useful projects. Welcome to my corner of the internet.</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">Explore my work <span aria-hidden="true">↗</span></a>
          <a className="button text-button" href="#about">About me <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-note">North Macedonia · Learning and building</p>
      </div>
    </section>
  );
}
