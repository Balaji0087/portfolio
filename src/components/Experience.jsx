export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="title center reveal">Experience</h2>
      <p className="sub center reveal">Where I've worked and what I've learned along the way.</p>

      <div className="timeline">
        <div className="t-item reveal">
          <div className="t-dot"></div>
          <div className="t-card featured">
            <div className="t-top">
              <h3>HiView AI Technologies LLP</h3>
              <span className="badge">Current</span>
            </div>
            <div className="roles">
              <div><strong>Associate Software Engineer</strong><span>June 2026 – Dec 2026</span></div>
              <div><strong>Software Developer Intern</strong><span>Dec 2025 – May 2026</span></div>
            </div>
            <ul>
              <li>Worked on a demand forecasting solution to estimate future demand and support planning.</li>
              <li>Worked with historical data for demand forecasting.</li>
              <li>Contributed to an AI assistant that helps users access forecast information.</li>
              <li>Learned the Snowflake cloud data platform and used it for storing and querying data.</li>
            </ul>
            <div className="tags small"><span>Demand Forecasting</span><span>AI Assistant</span><span>Snowflake</span></div>
          </div>
        </div>

        <div className="t-item reveal">
          <div className="t-dot"></div>
          <div className="t-card">
            <h3>MERN Stack Development <em>· Internship</em></h3>
            <p className="meta">Phoenix Softech, Madurai · May 2025</p>
          </div>
        </div>

        <div className="t-item reveal">
          <div className="t-dot"></div>
          <div className="t-card">
            <h3>Web Development <em>· Internship</em></h3>
            <p className="meta">Baboolsoft, Sivakasi · May – June 2023</p>
            <p className="meta">Held at Ayya Nadar Janaki Ammal College</p>
          </div>
        </div>
      </div>

      <h2 className="title center reveal" style={{ marginTop: "5rem" }}>Education</h2>
      <div className="edu">
        <div className="edu-card reveal">
          <span className="edu-year">2024 – 2026</span>
          <h3>Master of Computer Application</h3>
          <p>Ayya Nadar Janaki Ammal College, Sivakasi</p>
          <div className="cgpa">CGPA <strong>8.41</strong></div>
        </div>
        <div className="edu-card reveal">
          <span className="edu-year">2021 – 2024</span>
          <h3>Bachelor of Computer Application</h3>
          <p>Ayya Nadar Janaki Ammal College, Sivakasi</p>
          <div className="cgpa">CGPA <strong>8.02</strong></div>
        </div>
      </div>
    </section>
  );
}
