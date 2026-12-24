import { useCallback, useEffect, useRef } from "react";
import Avatar from "./Avatar";
import { hasMouse, prefersReducedMotion } from "../hooks/motion";
import useScrollFrame from "../hooks/useScrollFrame";
import useTyping from "../hooks/useTyping";

const ROLES = [
  "Associate Software Engineer",
  "Full-Stack MERN Developer",
  "Python & Flask Developer",
  "Snowflake | Demand Forecasting",
];

export default function Hero() {
  const role = useTyping(ROLES);
  const wrap = useRef(null);
  const arch = useRef(null);

  // Gentle parallax while the hero is on screen
  useScrollFrame(useCallback(() => {
    const y = scrollY;
    if (prefersReducedMotion() || y >= innerHeight * 1.2) return;
    arch.current.style.setProperty("--py", `${y * -0.08}px`);
    arch.current.querySelector(".avatar").style.setProperty("--av", `${Math.min(y * 0.12, 60)}px`);
  }, []));

  // Subtle 3D tilt of the arch following the mouse (desktop only)
  useEffect(() => {
    if (prefersReducedMotion() || !hasMouse()) return;
    const el = wrap.current;
    const setTilt = (rx, ry) => {
      arch.current.style.setProperty("--rx", `${rx}deg`);
      arch.current.style.setProperty("--ry", `${ry}deg`);
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      setTilt(y * -8, x * 10);
    };
    const onLeave = () => setTilt(0, 0);
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section id="home" className="hero">
      <h1 className="hero-name">S. Balaji</h1>
      <h2 className="hero-role"><span id="typed">{role}</span><span className="caret">|</span></h2>
      <p className="hero-text">
        MCA graduate building demand forecasting solutions, AI assistants and full-stack web apps
        with Python, the MERN stack and Snowflake.
      </p>

      <div className="arch-wrap" ref={wrap}>
        <div className="arch" ref={arch}>
          <div className="arch-glow"></div>
          <span className="monogram">SB</span>
          <Avatar />
          <span className="chip c1" style={{ "--d": "1.5s" }}>Python</span>
          <span className="chip c2" style={{ "--d": "1.65s" }}>React</span>
          <span className="chip c3" style={{ "--d": "1.8s" }}>Snowflake</span>
          <span className="chip c4" style={{ "--d": "1.95s" }}>Flask</span>
          <span className="chip c5" style={{ "--d": "2.1s" }}>MongoDB</span>
<span className="chip c6" style={{ "--d": "2.1s" }}>java</span>
<span className="chip c7" style={{ "--d": "2.1s" }}>Spring Boot</span>
        </div>
      </div>

      <a className="btn-gradient" href="assets/S_Balaji_Resume.pdf" download>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>
        Download CV
      </a>
    </section>
  );
}
