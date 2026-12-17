const experience = [
  {
    company: "Indium (Client: Uber)",
    role: "Data Engineer",
    period: "Sep 2025 – Present",
    location: "India",
    points: [
      "Built a config-driven PySpark pipeline for Uber Eats Competitor Intelligence, matching merchants across 33 countries and processing around 400K matched pairs daily.",
      "Developed an automated data quality framework monitoring 200+ Hive tables across 24 competitors and 46 countries, validating nulls, duplicates, match rates, volumes and snapshot integrity.",
      "Scaled merchant conflation to 23 countries with zero data difference; reliability guards and Presto timeout handling helped remove recurring production failures.",
      "Supported review-based order-estimation validation, with 92–99% store-level agreement."
    ],
    tags: ["PySpark", "Python", "SQL", "Hive", "Presto", "Piper"]
  },
  {
    company: "Games24x7",
    role: "Analyst-1 · Data Engineering & Analytics",
    period: "Apr 2025 – Sep 2025",
    location: "India",
    points: [
      "Built expert-lineup performance marts and data views to support contract optimization and faster business insights.",
      "Supported Smart Chatbot and Fastrack through event instrumentation, validation, funnel reporting and end-to-end data checks.",
      "Prototyped a real-time gameplay pipeline using Kafka and PySpark Structured Streaming on Databricks with Delta Lake, designed for 10TB+ of gameplay data daily."
    ],
    tags: ["Kafka", "PySpark", "Databricks", "Delta Lake", "ETL"]
  },
  {
    company: "Fi Money",
    role: "Analyst-1 · Tech & Product",
    period: "Jan 2024 – Mar 2025",
    location: "India",
    points: [
      "Automated funnel success and drop-off analysis using Python, SQL and big-data workflows.",
      "Built Snowflake ETL workflows and contributed to migrating data workflows to GCP using Airflow.",
      "Developed anomaly detection across 40+ onboarding steps using 14-day moving averages and time-series techniques, reducing RCA time by around 50%.",
      "Contributed to a 4–5% improvement in KYC success."
    ],
    tags: ["Python", "SQL", "Snowflake", "Airflow", "GCP"]
  }
];

const projects = [
  {
    n: "01",
    title: "Competitor Intelligence Data Quality Framework",
    date: "Indium · Uber Eats",
    desc: "An automated validation layer for large-scale merchant-mapping datasets, replacing repetitive manual SQL checks with repeatable quality monitoring.",
    points: [
      "Monitors 200+ Hive tables across 24 competitors and 46 countries.",
      "Runs parallel checks for volumes, nulls, duplicates, match rates and snapshot integrity.",
      "Reduced root-cause analysis time by more than 50%."
    ],
    stack: ["PySpark", "Python", "SQL", "Hive", "Piper"]
  },
  {
    n: "02",
    title: "Cross-competitor Merchant Matching",
    date: "Indium · Uber Eats",
    desc: "Config-driven merchant matching workflows connecting competitor records across markets for downstream competitor intelligence.",
    points: [
      "Scaled matching workflows across 33 countries.",
      "Processes approximately 400K matched merchant pairs daily using fuzzy matching.",
      "Added reliability checks and timeout handling for production stability."
    ],
    stack: ["PySpark", "Python", "SQL", "Presto"]
  },
  {
    n: "03",
    title: "Real-time Gameplay Data Pipeline",
    date: "Games24x7",
    desc: "A streaming pipeline prototype designed to make gameplay events available for analytics faster than traditional batch reporting.",
    points: [
      "Kafka-based event ingestion with PySpark Structured Streaming.",
      "Databricks and Delta Lake for transformation and storage.",
      "Designed for 10TB+ of gameplay data daily."
    ],
    stack: ["Kafka", "PySpark", "Databricks", "Delta Lake"]
  },
  {
    n: "04",
    title: "Onboarding Funnel Analytics & Anomaly Detection",
    date: "Fi Money",
    desc: "Automated funnel reporting and anomaly detection to identify unusual changes across onboarding journeys.",
    points: [
      "Analysed 40+ onboarding steps using 14-day moving averages and time-series techniques.",
      "Reduced investigation time by around 50%.",
      "Contributed to a 4–5% increase in KYC success."
    ],
    stack: ["Python", "SQL", "Snowflake", "Airflow"]
  }
];

const skillGroups = [
  { title: "Programming Languages", skills: "Python · SQL · Java · C++ · C" },
  { title: "Data Engineering", skills: "Apache Spark · PySpark · Databricks · Delta Lake · Lakeflow Spark Declarative Pipelines" },
  { title: "Platforms & Orchestration", skills: "Snowflake · Airflow · Piper · Kafka · Hadoop · Presto" },
  { title: "Data Practices", skills: "ETL Pipelines · Data Warehousing · Data Modelling · Data Quality · Big Data Processing" },
  { title: "Analytics", skills: "A/B Testing · Funnel Analysis · Statistical Analysis · Tableau" }
];

const recognitions = [
  { title: "Databricks Certified Data Engineer Associate", detail: "Professional certification" },
  { title: "Shining Star Award", detail: "Indium / Uber · Recognized for the automated data quality framework" },
  { title: "Fi Star Award", detail: "Fi Money · Recognized for improving key metrics and reducing RCA time" },
  { title: "CNI Hackathon", detail: "Among the top 35 teams to qualify for the second round of the AI Challenge: Fence and Conquer" },
  { title: "Placement Cell, IIIT Naya Raipur", detail: "Head Coordinator · Solved 1,500+ DSA problems" }
];

function SectionIntro({ title, description }: { title: string; description: string }) {
  return (
    <div className="section-intro">
      <div className="section-heading-row">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="site-shell" id="top">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Rachit Chaddha home">RC<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow">DATA ENGINEER @ INDIUM <span>·</span> INDIA</p>
        <p className="hello">Hello, I&apos;m</p>
        <h1 id="hero-title">Rachit Chaddha<span>.</span></h1>
        <h2>I build reliable data pipelines and scalable data platforms.</h2>
        <p className="hero-copy">With 3 years of experience across food-tech, gaming and fintech, I work on building dependable data systems and turning complex data into useful insights.</p>
        <div className="hero-actions">
          <a className="button button-outline" href="/resume.pdf" target="_blank" rel="noreferrer">Download Resume <span aria-hidden="true">↗</span></a>
          <a className="button button-filled" href="#projects">Explore Projects <span aria-hidden="true">↘</span></a>
        </div>
        <div className="social-links" aria-label="Social links">
          <a href="https://www.linkedin.com/in/rachit-chaddha-046bbb206/" target="_blank" rel="noreferrer"><span className="social-icon">in</span> LinkedIn</a>
          <span className="social-divider" aria-hidden="true">·</span>
          <a href="mailto:rachitchaddha1@gmail.com"><span className="mail-icon" aria-hidden="true">✉</span> Email</a>
        </div>
      </section>

      <section className="section" id="experience">
        <SectionIntro title="Experience" description="Roles where I've built production data systems at scale." />
        <div className="experience-list">
          {experience.map((job, index) => (
            <article className="experience-row" key={job.company}>
              <div className="experience-index">0{index + 1}</div>
              <div className="experience-main">
                <div className="experience-company">
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                  <span>{job.location}</span>
                </div>
                <div className="experience-detail">
                  <time>{job.period}</time>
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <div className="tag-list">{job.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <SectionIntro title="Projects" description="Selected work spanning data quality, merchant matching, streaming and analytics." />
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-item" key={project.n}>
              <div className="project-meta"><span>{project.n} / PROJECT</span><span>{project.date}</span></div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p className="project-description">{project.desc}</p>
                <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <div className="tag-list">{project.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="awards">
        <SectionIntro title="Awards & Achievements" description="Recognition for impact, learning and delivery." />
        <div className="education-block">
          {recognitions.map((item) => (
            <article className="education-row" key={item.title}>
              <div><h3>{item.title}</h3><p>{item.detail}</p></div>
              {item.title.startsWith("Databricks") ? <span className="status-label">Certified</span> : null}
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <SectionIntro title="Technical Skills" description="A snapshot of the tools and technologies I work with." />
        <div className="skills-list">
          {skillGroups.map((group) => (
            <div className="skill-row" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.skills}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="education">
        <SectionIntro title="Education" description="Academic background and qualifications." />
        <div className="education-block">
          <article className="education-row">
            <div><h3>IIIT Naya Raipur</h3><p>B.Tech · Data Science and Artificial Intelligence</p></div>
            <span>2020 – 2024 <b>·</b> CGPA 8.83 / 10</span>
          </article>
          <article className="education-row">
            <div><h3>Aim Public Senior Secondary School</h3><p>Class XII</p></div>
            <span>2018 – 2020 <b>·</b> 94%</span>
          </article>
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <h2 className="contact-title">Contact Me</h2>
        <div className="contact-content">
          <div>
            <p className="contact-overline">LET&apos;S WORK TOGETHER</p>
            <h2>Have a project or opportunity in mind?</h2>
            <p className="contact-copy">I&apos;m always happy to connect about data engineering, scalable platforms, and interesting problems to solve.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-filled" href="mailto:rachitchaddha1@gmail.com">Email me <span aria-hidden="true">↗</span></a>
            <a className="button button-outline" href="https://www.linkedin.com/in/rachit-chaddha-046bbb206/" target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="footer-bottom"><span>© 2026 Rachit Chaddha</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
