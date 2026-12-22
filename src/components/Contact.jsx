export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2 className="title center tilt reveal">Get In To Touch !</h2>
      <p className="sub center reveal">Open to opportunities, collaborations and a good tech conversation.</p>
      <div className="contact-grid">
        <a className="c-card reveal" href="mailto:balajihari0345@gmail.com">
          <svg viewBox="0 0 24 24" width="34" height="34"><path fill="#EA4335" d="M2 6.5V18a2 2 0 0 0 2 2h2V9.8l6 4.5 6-4.5V20h2a2 2 0 0 0 2-2V6.5a2.5 2.5 0 0 0-4-2L12 9 6 4.5a2.5 2.5 0 0 0-4 2Z"/></svg>
          <div><strong>Gmail</strong><span>balajihari0345@gmail.com</span></div>
        </a>
        <a className="c-card reveal" href="https://wa.me/918148502426" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" width="34" height="34"><path fill="#25D366" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .3-3.4-.7a11.6 11.6 0 0 1-4.6-4.1c-.3-.5-1.2-1.6-1.2-3s.8-2.2 1-2.5a1.1 1.1 0 0 1 .8-.4h.6c.2 0 .4 0 .7.5l.9 2.2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6a8.3 8.3 0 0 0 1.5 1.9 7.4 7.4 0 0 0 2.2 1.3c.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3a2.6 2.6 0 0 1-.2 1.5Z"/></svg>
          <div><strong>WhatsApp</strong><span>+91 81485 02426</span></div>
        </a>
        <a className="c-card reveal" href="https://linkedin.com/in/balaji-s-a36324268" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" width="34" height="34"><path fill="#0A66C2" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>
          <div><strong>LinkedIn</strong><span>balaji-s-a36324268</span></div>
        </a>
        <a className="c-card reveal" href="https://github.com/Balaji0087" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="#1d1f20"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
          <div><strong>GitHub</strong><span>Balaji0087</span></div>
        </a>
      </div>
      <footer className="footer">© <span id="year">{new Date().getFullYear()}</span> S. Balaji · Built with HTML, CSS &amp; JavaScript</footer>
    </section>
  );
}
