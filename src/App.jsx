import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">SP.</div>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>


      {/* HERO */}
      <section className="hero">

        <div className="hero-content">

          <p className="intro">SOFTWARE ENGINEERING · COMPUTER SCIENCE</p>

          <h1>
            Hello, I'm
            <br />
            <span>Pravallika.</span>
          </h1>

          <h2>Computer Science Graduate & Aspiring Software Professional</h2>

          <a
            href="#projects"
            className="primary-btn"
          >
            Explore My Work →
          </a>

          <div className="social-links">

            <a
              href="https://github.com/syreddypravallika"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">GH</span>
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/syreddy-pravallika"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">in</span>
              LinkedIn
            </a>

            <a
              href="https://leetcode.com/u/cArpXD6VfV/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">&lt;/&gt;</span>
              LeetCode
            </a>

          </div>

        </div>

      </section>


      {/* ABOUT */}
      <section className="section" id="about">

        <div className="section-title">
          <p>ABOUT ME</p>

          <h2>
            Who I am
            <span>.</span>
          </h2>
        </div>


        <div className="about-grid">

          <div className="about-highlight">

            <div className="quote">“</div>

            <h3>
              Learning, building and continuously
              growing through technology.
            </h3>

          </div>


          <div className="about-text">

            <p>
              I am a Computer Science graduate with a strong interest
              in software and technology. I have explored different
              areas of development including frontend development,
              MERN Stack, Java and data-oriented technologies.
            </p>

            <p>
              During my internship, I gained practical exposure to
              React.js, JavaScript, Node.js, MongoDB and Postman while
              working on development tasks and understanding the
              software development process.
            </p>

            <p>
              I am interested in opportunities where I can apply my
              technical knowledge, learn from experienced teams and
              contribute to real-world projects.
            </p>

          </div>

        </div>

      </section>


      {/* SKILLS */}
      <section className="section skills-section" id="skills">

        <div className="section-title">

          <p>SKILLS & TECHNOLOGIES</p>

          <h2>
            What I work with
            <span>.</span>
          </h2>

        </div>


        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-icon">&lt;/&gt;</div>

            <h3>Programming</h3>

            <div className="tags">
              <span>Java</span>
              <span>JavaScript</span>
              <span>SQL</span>
            </div>
          </div>


          <div className="skill-card">
            <div className="skill-icon">◈</div>

            <h3>Frontend</h3>

            <div className="tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>React.js</span>
            </div>
          </div>


          <div className="skill-card">
            <div className="skill-icon">⚙</div>

            <h3>Backend</h3>

            <div className="tags">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>Java</span>
            </div>
          </div>


          <div className="skill-card">
            <div className="skill-icon">▣</div>

            <h3>Database</h3>

            <div className="tags">
              <span>MongoDB</span>
              <span>MySQL</span>
            </div>
          </div>


          <div className="skill-card">
            <div className="skill-icon">✦</div>

            <h3>Tools & Concepts</h3>

            <div className="tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>Postman</span>
              <span>OOP's</span>
            </div>
          </div>

        </div>


        {/* CURRENTLY EXPLORING */}
        <div className="exploring">

          <div className="exploring-heading">
            <span>✦</span>
            Currently Exploring
          </div>


          <div className="exploring-items">

            <div>
              <strong>AI Automation</strong>
              <p>
                Exploring AI-powered automation and practical
                workflows.
              </p>
            </div>

            <div>
              <strong>Claude</strong>
              <p>
                Creating skills and experimenting with
                AI-assisted development.
              </p>
            </div>

            <div>
              <strong>AI + Productivity</strong>
              <p>
                Connecting AI tools and exploring smarter
                development workflows.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* EXPERIENCE */}
      <section className="section" id="experience">

        <div className="section-title">

          <p>EXPERIENCE</p>

          <h2>
            Where I've learned
            <span>.</span>
          </h2>

        </div>


        <div className="experience-card">

          <div className="experience-date">
            <span>Jan-Mar 2026</span>
            <span>INTERNSHIP</span>
          </div>


          <div className="experience-content">

            <p className="experience-label">
              MERN STACK DEVELOPMENT
            </p>

            <h3>Software Development Intern</h3>

            <h4>Hands-on Development Experience</h4>

            <p>
              Gained practical experience in MERN Stack development
              and worked with React.js, JavaScript, Node.js,
              MongoDB and Postman. Worked on development tasks,
              frontend implementation and API-related workflows
              while building an understanding of real-world
              software development practices.
            </p>

            <div className="tags">
              <span>React.js</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>MongoDB</span>
              <span>Postman</span>
            </div>

          </div>

        </div>

      </section>


      {/* PROJECTS */}
      <section className="section projects-section" id="projects">

        <div className="section-title">

          <p>PROJECTS</p>

          <h2>
            Things I've built
            <span>.</span>
          </h2>

        </div>


        <div className="projects-grid">


          {/* FIRE SAFETY */}
          <article className="project-card">
            <div className="project-content">

              <p className="project-category">
                WEBSITE
              </p>

              <h3>Fire Safety Website</h3>

              <span className="project-line"></span>

              <p className="description">
                A professional and responsive website developed
                for fire safety services and information.
                <br />
                Designed the interface to present important
                services and content in a clear and user-friendly way.
                <br />
                Focused on responsive layouts and a clean visual
                structure across different screen sizes.
              </p>


              <div className="tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React</span>
              </div>


              <div className="project-links">

                <a
                  href="https://fireesafetyy.netlify.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Website ↗
                </a>

                <a
                  href="https://github.com/syreddypravallika"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

              </div>

            </div>

          </article>


          {/* ASBESTOS */}
          <article className="project-card">
              <div className="project-content">

              <p className="project-category">
                BUSINESS WEBSITE
              </p>

              <h3>Asbestos & Mold Remedy</h3>

              <span className="project-line"></span>

              <p className="description">
                A responsive website created for asbestos and mold
                remediation services.
                <br />
                Built a clean service-focused interface to present
                company information and offerings effectively.
                <br />
                Focused on professional presentation, responsive
                design and a simple user experience.
              </p>


              <div className="tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React</span>
              </div>


              <div className="project-links">

                <a
                  href="https://remeady.netlify.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Website ↗
                </a>

                <a
                  href="https://github.com/syreddypravallika/Asbestos-and-Mold"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

              </div>

            </div>

          </article>


          {/* SENTIMENT */}
          <article className="project-card">
            <div className="project-content">

              <p className="project-category">
                MACHINE LEARNING
              </p>

              <h3>Sentiment Analysis</h3>

              <span className="project-line"></span>

              <p className="description">
                A sentiment analysis project developed to analyse
                review data using machine learning and NLP concepts.
                <br />
                The project focuses on processing review text and
                identifying meaningful sentiment patterns.
                <br />
                Implemented classification approaches to analyse
                and predict sentiment from user-generated content.
              </p>


              <div className="tags">
                <span>Python</span>
                <span>BERT</span>
                <span>Machine Learning</span>
                <span>NLP</span>
              </div>


              <div className="project-links">

                <a
                  href="https://github.com/syreddypravallika/sentiment-analysis-project"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

              </div>

            </div>

          </article>


          {/* EDUCATION */}
          <article className="project-card">
            <div className="project-content">

              <p className="project-category">
                FULL STACK DEVELOPMENT
              </p>

              <h3>Education Institute Website</h3>

              <span className="project-line"></span>

              <p className="description">
                An education institute website developed as a
                complete web development project.
                <br />
                Built one version using the MERN Stack with
                frontend and backend technologies.
                <br />
                Also created another version using Java,
                giving experience with different development
                approaches and technologies.
              </p>


              <div className="tags">
                <span>MERN Stack</span>
                <span>React</span>
                <span>Node.js</span>
                <span>MongoDB</span>
                <span>Java</span>
              </div>


              <div className="project-links">

                <a
                  href="https://github.com/syreddypravallika/Academy-Website"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

              </div>

            </div>

          </article>

        </div>

      </section>


      {/* EDUCATION */}
      <section className="section education-section" id="education">

        <div className="section-title">

          <p>ACADEMIC BACKGROUND</p>

          <h2>
            Education
            <span>.</span>
          </h2>

        </div>


        <div className="education-list">


          <div className="education-row">

            <div>
              <span>B.TECH</span>

              <h3>
                Bachelor of Technology — Computer Science Engineering
              </h3>

              <p>
  Matrusri Engineering College, Hyderabad
</p>
<p className="education-score">
  CGPA: 7.32
</p>
            </div>

            <strong>2021 — 2025</strong>

          </div>


          <div className="education-row">

            <div>
              <span>INTERMEDIATE</span>

              <h3>
                Intermediate — MPC
              </h3>

              <p>
                Sri Chaitanya Junior College, Hyderabad
              </p>
        
<p className="education-score">
  Percentage:85%
</p>
            </div>

            <strong>2019 — 2021</strong>

          </div>


          <div className="education-row">

            <div>
              <span>HIGH SCHOOL</span>

              <h3>
                Secondary School Education
              </h3>

              <p>
                Sri Chaitanya High School, Hyderabad
              </p>
<p className="education-score">
  CGPA: 9.5
</p>
            </div>

            <strong>2018 — 2019</strong>
          
          </div>

        </div>

      </section>


      {/* CONTACT */}
      <section className="contact-section" id="contact">

        <div className="contact-inner">

          <p className="section-label">
            GET IN TOUCH
          </p>

          <h2>
            Let's connect
            <span>.</span>
          </h2>

          <p className="contact-text">
            I'm open to opportunities where I can learn,
            contribute and grow as a software professional.
          </p>


          <a
            className="email"
            href="mailto:syreddypravallika773@gmail.com"
          >
            syreddypravallika773@gmail.com
          </a>


          <div className="contact-details">

            <a href="tel:9059847605">
              <small>PHONE</small>
              <span>9059847605</span>
            </a>


            <a
              href="https://github.com/syreddypravallika"
              target="_blank"
              rel="noreferrer"
            >
              <small>GITHUB</small>
              <span>syreddypravallika</span>
            </a>


            <a
              href="https://www.linkedin.com/in/syreddy-pravallika"
              target="_blank"
              rel="noreferrer"
            >
              <small>LINKEDIN</small>
              <span>Syreddy Pravallika</span>
            </a>

          </div>

        </div>

      </section>


      {/* FOOTER */}
      <footer>

        <strong>SP.</strong>

        <span>
          © 2026 Syreddy Pravallika
        </span>

        <span>
          Built with React
        </span>

      </footer>

    </div>
  );
}

export default App;