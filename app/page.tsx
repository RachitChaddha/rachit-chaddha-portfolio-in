import ChessboardBackdrop from "./components/ChessboardBackdrop";
import InteractiveMascot from "./components/InteractiveMascot";

const experience = [
  {
    company: "Indium (Client: Uber)",
    role: "Data Engineer",
    period: "Sep 2025 – Present",
    points: [
      "Engineered a single configuration-driven PySpark pipeline for Uber Eats Competitor Intelligence, automating cross-competitor merchant matching across 33 countries and processing approximately 400K matched merchant pairs daily using fuzzy matching algorithms.",
      "Designed and owned an automated data quality framework monitoring 200+ Hive tables across 24 competitors and 46 countries, leveraging 10 parallel PySpark jobs to validate nulls, duplicates, match rates, data volumes and snapshot integrity, reducing RCA time by more than 50%.",
      "Scaled global merchant conflation to 23 countries and moved it from sequential to per-country parallel execution with zero data difference. Added guards and Presto timeout handling that removed recurring production failures.",
      "Improved order-estimation accuracy with reviews-based outlier handling, validated at 92–99% store-level agreement.",
    ],
    tags: ["PySpark", "Python", "SQL", "Hive", "Presto", "Piper"],
  },
  {
    company: "Games24x7",
    role: "Analyst-1 (Data Engineering & Analytics)",
    period: "Apr 2025 – Sep 2025",
    points: [
      "Automated data pipelines to track expert team's lineup performance (pre- and post-match) in terms of winning amount and points scored, and built scalable data marts/views to support cross-team analytics, enabling expert's contract optimization, cost reduction, and faster insights.",
      "Led data initiatives for two major deployments (Smart Chatbot & Fastrack) — from event instrumentation and data validation, to data mart creation, funnel reporting, and ensuring end-to-end data sanity.",
      "Implemented a real-time data pipeline prototype to ingest and process gameplay events processing 10TB+ data volume daily using Apache Kafka and PySpark (Structured Streaming) on Databricks, with Delta Lake storage for analytics.",
    ],
    tags: ["Apache Kafka", "PySpark", "Databricks", "Delta Lake", "ETL"],
  },
  {
    company: "Fi Money",
    role: "Analyst-1 (Tech & Product)",
    period: "Jan 2024 – Mar 2025",
    points: [
      "Worked in the Acquisition, Onboarding & Growth Infra Team, analyzing multiple user funnels to track success rates, drop-offs, and driving automations and optimization opportunities using Python, SQL, and Big Data tools.",
      "Worked with ETL pipelines by querying and optimizing datasets in Snowflake; later contributed to migration of workflows to GCP with Airflow orchestration for cost optimization and scalability.",
      "Implemented anomaly detection for 40+ onboarding steps using 14-day moving averages and time-series ML models to improve accuracy and reduce false positives, cutting RCA time by 50%.",
      "Collaborated across teams to optimize KYC stage funnels, achieving a 4–5% increase in success rates.",
    ],
    tags: ["Python", "SQL", "Snowflake", "Airflow", "GCP"],
  },
];

const skillGroups = [
  {
    title: "Programming Languages",
    items: ["SQL", "Python", "Java", "C", "C++"],
  },
  {
    title: "DE & Big Data Tools",
    items: [
      "Apache Spark",
      "PySpark",
      "Databricks",
      "Delta Lake",
      "Lakehouse Concepts",
      "Lakeflow Spark Declarative Pipelines (DLT)",
      "Snowflake",
      "Airflow",
      "Piper",
      "ETL Pipelines",
      "Data Warehousing",
      "Big Data Processing",
    ],
  },
  {
    title: "DS & Analytics",
    items: ["A/B Testing", "Statistical Analysis", "Funnel Analysis", "Tableau"],
  },
  {
    title: "Core CS Concepts",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    title: "Problem Solving & Interests",
    items: ["Competitive Programming (CP)", "Logical Reasoning", "Problem-Solving"],
  },
];

const achievements = [
  {
    title: "Databricks Certified Data Engineer Associate",
    detail: "Industry certification in Lakehouse engineering and PySpark pipelines",
    badge: "Certified",
  },
  {
    title: "Shining Star Award (Uber / Indium)",
    detail: "Recognized for building an automated data quality pipeline covering 200+ tables",
  },
  {
    title: "Fi Star Award (Fi Money)",
    detail: "Recognized for driving an increase in key metrics and reducing RCA time",
  },
  {
    title: "Head Coordinator, Placement Cell",
    detail: "Led campus placement coordination at IIIT Raipur",
  },
  {
    title: "CNI Hackathon — Top 35 Teams",
    detail: "Qualified for the second round of the AI Challenge: Fence and Conquer",
  },
  {
    title: "1,500+ DSA Problems Solved",
    detail: "Consistent problem solving across competitive programming platforms",
  },
];

const highlights = [
  { label: "Databricks Certified", value: "Data Engineer Associate" },
  { label: "Domains", value: "Food-Tech · Gaming · Fintech" },
  { label: "Education", value: "B.Tech DSAI, IIIT Raipur" },
  { label: "Recognition", value: "Shining Star & Fi Star Awards" },
];

function YellowSwoosh() {
  return (
    <svg
      className="name-swoosh"
      viewBox="0 0 380 42"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      {/* Main curved hand-drawn yellow swoosh */}
      <path
        className="swoosh-path"
        d="M8 29 C86 14, 198 11, 316 20 C328 21, 336 22, 342 22"
        stroke="#F3C943"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* Three small bulb-like decorative strokes at the end */}
      <g className="swoosh-bulbs">
        <path
          className="bulb bulb-1"
          d="M349 14 L359 6"
          stroke="#F3C943"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <circle className="bulb bulb-1" cx="362" cy="4.5" r="3" fill="#F3C943" />

        <path
          className="bulb bulb-2"
          d="M352 21 L368 20"
          stroke="#F3C943"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <circle className="bulb bulb-2" cx="372" cy="19.8" r="3" fill="#F3C943" />

        <path
          className="bulb bulb-3"
          d="M348 28 L358 35"
          stroke="#F3C943"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <circle className="bulb bulb-3" cx="361" cy="37" r="3" fill="#F3C943" />
      </g>
    </svg>
  );
}

function HeadingDoodle({ variant = "rays" }: { variant?: "rays" | "arc" | "spark" }) {
  if (variant === "arc") {
    return (
      <svg className="heading-doodle doodle-arc" viewBox="0 0 42 22" fill="none" aria-hidden="true">
        <path
          d="M4 16 C14 4, 28 4, 38 14"
          stroke="#F3C943"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <circle cx="38" cy="6" r="2.6" fill="#F3C943" />
      </svg>
    );
  }
  if (variant === "spark") {
    return (
      <svg className="heading-doodle doodle-spark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 4 L19 13 L28 16 L19 19 L16 28 L13 19 L4 16 L13 13 Z"
          fill="#F3C943"
        />
      </svg>
    );
  }
  return (
    <svg className="heading-doodle doodle-rays" viewBox="0 0 36 32" fill="none" aria-hidden="true">
      <path d="M6 18 L14 6" stroke="#F3C943" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M12 22 L28 14" stroke="#F3C943" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M14 27 L27 28" stroke="#F3C943" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="page-wrapper" id="top">
      <ChessboardBackdrop />

      <div className="site-shell">
        <header className="topbar">
          <a className="brand" href="#top" aria-label="Rachit Chaddha home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 40 28" width="32" height="22" fill="none">
                <path
                  d="M4 24 V4 H13 C17.5 4 19.5 6.5 19.5 10 C19.5 13.5 17 15.8 13 16 H4 M12 16 L19.5 24"
                  stroke="#202020"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M35.5 8.5 C33.5 5.6 30.2 4 27 4 C22 4 18.8 8 18.8 14 C18.8 20 22 24 27 24 C30.4 24 33.6 22.3 35.5 19.5"
                  stroke="#202020"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-name">Rachit Chaddha</span>
          </a>

          <nav aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="nav-cta" href="#contact">
            Let&apos;s Connect
            <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
              <path
                d="M17.5 2.5 L8.8 11.2 M17.5 2.5 L12.1 17.5 L8.8 11.2 L2.5 7.9 L17.5 2.5 Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </header>

        <main>
          {/* HERO */}
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-left">
              <p className="hero-pill">
                <span className="hero-pill-dot" aria-hidden="true" />
                Data Engineer
              </p>

              <h1 id="hero-title" className="hero-heading">
                <span className="hero-greeting">Hi, I&apos;m </span>
                <span className="hero-name-wrap">
                  <span className="hero-name">Rachit Chaddha</span>
                  <YellowSwoosh />
                </span>
                <span className="hero-period">.</span>
              </h1>

              <p className="hero-copy">
                Building reliable and scalable data solutions — turning complex
                data into trusted insights and measurable impact.
              </p>

              <div className="hero-actions">
                <a className="btn btn-dark" href="#experience">
                  Explore My Work
                  <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true">
                    <path
                      d="M4 10 H16 M11 5 L16 10 L11 15"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <a className="btn btn-outline" href="#about">
                  Know More
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                    <path
                      d="M10 4 V16 M5 11 L10 16 L15 11"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              {/* Subtle paper plane yellow doodle trail */}
              <svg
                className="paper-plane-doodle"
                viewBox="0 0 290 100"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 88 C42 96, 88 86, 102 62 C112 44, 88 30, 74 44 C58 60, 78 90, 126 78 C168 68, 204 42, 234 26"
                  stroke="#CFCFD8"
                  strokeWidth="1.7"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <path
                  d="M236 22 L278 12 L254 44 L249 30 L236 22 Z M249 30 L278 12"
                  stroke="#F3C943"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="hero-right">
              <InteractiveMascot />
            </div>

            <a className="scroll-indicator" href="#about" aria-label="Scroll down to About section">
              <span className="scroll-text">Scroll down</span>
              <span className="scroll-circle" aria-hidden="true">
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
                  <path
                    d="M10 4 V16 M5 11 L10 16 L15 11"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </section>

          {/* ABOUT */}
          <section className="section" id="about">
            <div className="about-grid">
              <div className="section-intro">
                <div className="heading-with-doodle">
                  <h2>About</h2>
                  <HeadingDoodle variant="spark" />
                </div>
                <p className="section-sub">
                  Practical engineering, dependable systems, clean data.
                </p>
              </div>
              <div className="about-body">
                <p className="about-lead">
                  I&apos;m a Data Engineer with a B.Tech in Data Science &amp;
                  Artificial Intelligence from IIIT Raipur. Across food-tech,
                  gaming, and fintech, I focus on building reliable pipelines,
                  automated data quality frameworks, and scalable analytics
                  platforms.
                </p>
                <div className="highlights-grid">
                  {highlights.map((item) => (
                    <div className="highlight-card" key={item.label}>
                      <span className="highlight-label">{item.label}</span>
                      <span className="highlight-value">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* EXPERIENCE */}
          <section className="section" id="experience">
            <div className="section-intro">
              <div className="heading-with-doodle">
                <h2>Experience</h2>
                <HeadingDoodle variant="rays" />
              </div>
              <p className="section-sub">
                Production data systems and projects shipped across roles.
              </p>
            </div>

            <div className="experience-list">
              {experience.map((job, idx) => (
                <article className="experience-row" key={job.company}>
                  <span className="experience-index">0{idx + 1}</span>
                  <div className="experience-content">
                    <div className="experience-meta">
                      <h3>{job.company}</h3>
                      <p className="experience-role">{job.role}</p>
                      <time>{job.period}</time>
                    </div>
                    <div className="experience-detail">
                      <ul>
                        {job.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <div className="tag-list">
                        {job.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SKILLS */}
          <section className="section" id="skills">
            <div className="section-intro">
              <div className="heading-with-doodle">
                <h2>Skills</h2>
                <HeadingDoodle variant="arc" />
              </div>
              <p className="section-sub">
                Core languages, big-data platforms, and analytical foundations.
              </p>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div className="skill-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="skill-items">
                    {group.items.map((item) => (
                      <span className="skill-pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* EDUCATION & ACHIEVEMENTS */}
          <section className="section" id="education">
            <div className="section-intro">
              <h2>Education &amp; Achievements</h2>
              <p className="section-sub">
                Academic foundation, certifications, and recognitions.
              </p>
            </div>

            <div className="edu-list">
              <div className="edu-row">
                <div>
                  <h3>IIIT Raipur</h3>
                  <p>B.Tech — Data Science and Artificial Intelligence (DSAI)</p>
                </div>
                <div className="edu-meta">
                  <span>2020 – 2024</span>
                  <span className="edu-score">8.83 / 10</span>
                </div>
              </div>
              <div className="edu-row">
                <div>
                  <h3>Aim Public Senior Secondary School</h3>
                  <p>Class XII</p>
                </div>
                <div className="edu-meta">
                  <span>2018 – 2020</span>
                  <span className="edu-score">94%</span>
                </div>
              </div>
            </div>

            <div className="achievements-grid">
              {achievements.map((item) => (
                <article className="achievement-row" key={item.title}>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  {item.badge ? (
                    <span className="achievement-badge">{item.badge}</span>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        </main>

        {/* CONTACT */}
        <footer className="contact-section" id="contact">
          <div className="contact-grid">
            <div>
              <p className="contact-kicker">GET IN TOUCH</p>
              <h2>Let&apos;s build something reliable together.</h2>
              <p className="contact-copy">
                Always open to discussing data engineering roles, scalable
                platforms, and thoughtful engineering problems.
              </p>
              <div className="contact-links">
                <a className="violet-link" href="mailto:rachitchaddha1@gmail.com">
                  rachitchaddha1@gmail.com
                </a>
                <span aria-hidden="true">·</span>
                <a
                  className="violet-link"
                  href="https://www.linkedin.com/in/rachit-chaddha-046bbb206/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="contact-actions">
              <a className="btn btn-dark" href="mailto:rachitchaddha1@gmail.com">
                Email Me
                <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true">
                  <path
                    d="M4 10 H16 M11 5 L16 10 L11 15"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                className="btn btn-outline"
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Download Resume
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                  <path
                    d="M10 4 V13 M6 9 L10 13 L14 9 M4 16 H16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Rachit Chaddha</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
