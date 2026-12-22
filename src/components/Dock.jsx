import useActiveSection from "../hooks/useActiveSection";

export default function Dock() {
  const active = useActiveSection();

  return (
    <nav className="dock" aria-label="Section navigation">
      <a href="#home" data-sec="home" className={active === "home" ? "active" : ""} title="Home">
        <svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg><span>Home</span>
      </a>
      <a href="#about" data-sec="about" className={active === "about" ? "active" : ""} title="About">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span>About</span>
      </a>
      <a href="#experience" data-sec="experience" className={active === "experience" ? "active" : ""} title="Experience">
        <svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg><span>Experience</span>
      </a>
      <a href="#works" data-sec="works" className={active === "works" ? "active" : ""} title="Works">
        <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3M8 9l-2 2 2 2M16 9l2 2-2 2"/></svg><span>Works</span>
      </a>
      <a href="#contact" data-sec="contact" className={active === "contact" ? "active" : ""} title="Contact">
        <svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8 17a4 4 0 0 1 8 0"/></svg><span>Contact</span>
      </a>
    </nav>
  );
}
