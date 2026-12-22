export default function Works() {
  return (
    <section id="works" className="section">
      <h2 className="title center reveal">Works</h2>
      <p className="sub center reveal">
        Projects that span frontend, backend and machine learning: from real-time chat to AI-powered management systems.
      </p>

      <div className="works">
        <article className="work reveal">
          <div className="work-art g1"><span className="big">BOOK<br />STORE</span><span className="pill">AI Assistant</span></div>
          <div className="work-body">
            <h3>Book Store Management System with AI Assistant</h3>
            <p>Full-stack book store management system built with MongoDB, Express, React and Node.js, with an AI assistant powered by a Flask API.</p>
            <div className="tags small"><span>MERN</span><span>Flask API</span><span>AI</span></div>
            <p className="cat">Category : Frontend &amp; Backend</p>
            <a className="live" href="https://book-store-frontend-7vz4.onrender.com/" target="_blank" rel="noopener">Live Demo →</a>
          </div>
        </article>

        <article className="work reveal">
          <div className="work-art g2"><span className="big">CHAT<br />APP</span><span className="pill">Realtime</span></div>
          <div className="work-body">
            <h3>Chatting Application with MERN Stack</h3>
            <p>Full-stack chat application built with MongoDB, Express, React and Node.js that lets users communicate online.</p>
            <div className="tags small"><span>MongoDB</span><span>Express</span><span>React</span><span>Node.js</span></div>
            <p className="cat">Category : Frontend &amp; Backend</p>
            <a className="live" href="https://chatting-application-5cmw.onrender.com" target="_blank" rel="noopener">Live Demo →</a>
          </div>
        </article>

        <article className="work reveal">
          <div className="work-art g3"><span className="big">HELMET<br />DETECT</span><span className="pill">YOLOv5</span></div>
          <div className="work-body">
            <h3>ML Model to Detect Helmets in Construction Sites</h3>
            <p>HTML and CSS on the front end, Python and Flask on the back end, with a YOLOv5 object-detection model.</p>
            <div className="tags small"><span>Python</span><span>Flask</span><span>YOLOv5</span></div>
            <p className="cat">Category : Machine Learning &amp; Backend</p>
          </div>
        </article>

        <article className="work reveal">
          <div className="work-art g4"><span className="big">BLOG<br />APP</span><span className="pill">CRUD</span></div>
          <div className="work-body">
            <h3>Personal Blog Application with MERN Stack</h3>
            <p>Full-stack blog platform built with MongoDB, Express, React and Node.js that lets users create, edit and delete posts.</p>
            <div className="tags small"><span>MERN</span><span>REST</span></div>
            <p className="cat">Category : Frontend &amp; Backend</p>
          </div>
        </article>

        <article className="work reveal">
          <div className="work-art g5"><span className="big">BUILD<br />CONSTRUCT</span><span className="pill">Firebase</span></div>
          <div className="work-body">
            <h3>Website for Building Construction</h3>
            <p>Built with HTML, CSS, Bootstrap and JavaScript, using Firebase as the database.</p>
            <div className="tags small"><span>Bootstrap</span><span>JavaScript</span><span>Firebase</span></div>
            <p className="cat">Category : Frontend</p>
          </div>
        </article>
      </div>
    </section>
  );
}
