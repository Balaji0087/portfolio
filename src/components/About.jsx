export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="title reveal">About Me</h2>
      <p className="lead reveal">
        Hi! I'm <strong>Balaji</strong>, an <strong>Associate Software Engineer at HiView AI Technologies LLP</strong>{" "}
        and an MCA graduate from Ayya Nadar Janaki Ammal College, Sivakasi. I work on product{" "}
        <strong>demand forecasting</strong>, an <strong>AI assistant</strong> that brings forecast information to users,
        and the <strong>Snowflake</strong> cloud data platform. Alongside that, I build full-stack applications with
        Python and the MERN stack. I enjoy problem-solving and keep growing my technical skills while adding value
        to the teams I work with.
      </p>

      <div className="stats reveal">
        <div className="stat"><span className="num">1+</span><span>Year at HiView AI</span></div>
        <div className="stat"><span className="num">5</span><span>Projects built</span></div>
        <div className="stat"><span className="num">8.41</span><span>MCA CGPA</span></div>
        <div className="stat"><span className="num">3</span><span>Internships</span></div>
      </div>

      <h2 className="title gradient-text reveal" style={{ marginTop: "4rem" }}>Skills</h2>
      <div className="skills">
        <div className="skill-card reveal">
          <div className="skill-head"><span className="dot"></span>Programming Languages</div>
          <div className="tags"><span>Python</span><span>Java</span></div>
        </div>
        <div className="skill-card reveal">
          <div className="skill-head"><span className="dot"></span>Web Technologies</div>
          <div className="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>ReactJS</span></div>
        </div>
        <div className="skill-card reveal">
          <div className="skill-head"><span className="dot"></span>Backend Frameworks</div>
          <div className="tags"><span>ExpressJS</span><span>Flask</span><span>Spring Boot</span></div>
        </div>
        <div className="skill-card reveal">
          <div className="skill-head"><span className="dot"></span>Databases</div>
          <div className="tags"><span>Snowflake</span><span>MySQL</span><span>MongoDB</span><span>Google Firebase</span></div>
        </div>
        <div className="skill-card reveal">
          <div className="skill-head"><span className="dot"></span>Key Areas</div>
          <div className="tags"><span>Demand Forecasting</span><span>AI Assistant</span><span>Snowflake</span></div>
        </div>
        <div className="skill-card reveal">
          <div className="skill-head"><span className="dot"></span>Languages</div>
          <div className="tags"><span>Tamil</span><span>English</span></div>
        </div>
      </div>
    </section>
  );
}
