const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#hobbies", label: "Interests" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top" aria-label="Boshko Tarchugovski, back to top">
          BT<span className="brand-dot">.</span>
        </a>
        <nav aria-label="Main navigation">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
      </div>
    </header>
  );
}
