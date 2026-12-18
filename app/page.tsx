import ChessboardBackdrop from "./components/ChessboardBackdrop";
import InteractiveMascot from "./components/InteractiveMascot";
import RocketScroller from "./components/RocketScroller";
import ScrollReveal from "./components/ScrollReveal";
import ThemeToggle from "./components/ThemeToggle";

const DATABRICKS_CERT_URL =
  "https://credentials.databricks.com/71a90772-03f3-4f57-8aad-0c72985d166a#acc.S471NZVtl";
const LEETCODE_URL = "https://leetcode.com/u/__sooneoo/";
const LINKEDIN_URL = "https://www.linkedin.com/in/rachit-chaddha-046bbb206/";
const EMAIL_URL = "mailto:rachitchaddha1@gmail.com";

const experience = [
  {
    id: "indium",
    company: "Indium (Uber)",
    role: "Data Engineer",
    period: "Sep 2025 – Present",
    points: [
      "Engineered a single configuration-driven PySpark pipeline for Uber Eats Competitor Intelligence, automating cross-competitor merchant matching across 33 countries and processing approximately 400K matched merchant pairs daily using fuzzy matching algorithms.",
      "Designed and owned an automated data quality framework monitoring 200+ Hive tables across 24 competitors and 46 countries, leveraging 10 parallel PySpark jobs to validate nulls, duplicates, match rates, data volumes and snapshot integrity, reducing RCA time by more than 50%.",
      "Scaled global merchant conflation to 23 countries and moved it from sequential to per-country parallel execution with zero data difference. Added guards and Presto timeout handling that removed recurring production failures.",
      "Improved order-estimation accuracy with reviews-based outlier handling, validated at 92–99% store-level agreement.",
    ],
    tags: ["PySpark", "Python", "SQL", "AWS S3", "Hive", "Presto", "Piper"],
  },
  {
    id: "games24x7",
    company: "Games24x7",
    role: "Analyst-1 (Data Engineering & Analytics)",
    period: "Apr 2025 – Sep 2025",
    points: [
      "Automated data pipelines to track expert team's lineup performance (pre- and post-match) in terms of winning amount and points scored, and built scalable data marts/views to support cross-team analytics, enabling expert's contract optimization, cost reduction, and faster insights.",
      "Led data initiatives for two major deployments (Smart Chatbot & Fastrack) — from event instrumentation and data validation, to data mart creation, funnel reporting, and ensuring end-to-end data sanity.",
      "Implemented a real-time data pipeline prototype to ingest and process gameplay events processing 10TB+ data volume daily using PySpark (Structured Streaming) on Databricks, with Delta Lake storage for analytics.",
    ],
    tags: ["PySpark", "Databricks", "Delta Lake", "ETL"],
  },
  {
    id: "fi",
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
      "Lakehouse",
      "DLT",
      "Airflow",
      "Piper",
      "ETL Pipelines",
    ],
  },
  {
    title: "Cloud & Storage",
    items: [
      "Amazon S3",
      "AWS",
      "GCP",
      "Snowflake",
      "Hive",
      "Presto",
      "Data Warehousing",
    ],
  },
  {
    title: "DS & Analytics",
    items: ["A/B Testing", "Statistical Analysis", "Funnel Analysis", "Tableau"],
  },
  {
    title: "Core CS Concepts",
    items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    title: "Problem Solving & CP",
    items: ["Competitive Programming", "Logical Reasoning", "Problem-Solving"],
  },
];

const achievements = [
  {
    title: "Databricks Certified Data Engineer Associate",
    detail: "Industry certification in Lakehouse engineering and PySpark pipelines",
    href: DATABRICKS_CERT_URL,
    linkLabel: "Verify Credential ↗",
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
    title: "Solved 1,500+ DSA problems across different platforms",
    detail: "Consistent algorithmic problem solving and competitive programming",
    href: LEETCODE_URL,
    linkLabel: "LeetCode Profile ↗",
    isLeetCode: true,
  },
  {
    title: "Head Coordinator, Placement Cell",
    detail: "Led campus placement coordination at IIIT Raipur",
  },
  {
    title: "CNI Hackathon — Top 35 Teams",
    detail: "Qualified for the second round of the AI Challenge: Fence and Conquer",
  },
];

function CompanyLogo({ id }: { id: string }) {
  if (id === "indium") {
    return (
      <span className="company-logo logo-indium" aria-hidden="true" title="Indium (Uber)">
        <svg viewBox="0 0 44 44" width="38" height="38" fill="none">
          <rect width="44" height="44" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
          <text
            x="22"
            y="25.5"
            textAnchor="middle"
            fill="#171717"
            fontSize="8.8"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="0.2"
          >
            IN
            <tspan fill="#F15A24">D</tspan>
            IUM
          </text>
          <rect x="6" y="29" width="32" height="1.8" rx="0.9" fill="#F15A24" opacity="0.85" />
        </svg>
      </span>
    );
  }
  if (id === "games24x7") {
    return (
      <span className="company-logo logo-g24" aria-hidden="true" title="Games24x7">
        <svg viewBox="0 0 44 44" width="38" height="38" fill="none">
          <rect width="44" height="44" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
          {/* Top orange chevron / diamond */}
          <path d="M22 9.5L32.5 15.8L28.8 18L22 13.9L15.2 18L11.5 15.8L22 9.5Z" fill="#F26522" />
          <path d="M22 14.8L27.5 18L22 21.2L16.5 18L22 14.8Z" fill="#F26522" opacity="0.92" />
          {/* Middle orange fold */}
          <path d="M11.5 20.6L22 26.9L32.5 20.6L32.5 24.4L22 30.7L11.5 24.4Z" fill="#0B3D91" />
          {/* Bottom blue fold */}
          <path d="M11.5 26.7L22 33L32.5 26.7L32.5 30L22 36.2L11.5 30Z" fill="#0B3D91" opacity="0.85" />
        </svg>
      </span>
    );
  }
  return (
    <span className="company-logo logo-fi" aria-hidden="true" title="Fi Money">
      <svg viewBox="0 0 44 44" width="38" height="38" fill="none">
        <rect width="44" height="44" rx="10" fill="#00B89F" />
        {/* Stylized geometric Fi mark */}
        <path
          d="M12.5 15.5C12.5 13.8 13.8 12.5 15.5 12.5H27.2V17.4H17.8V20.5H24.2V25H17.8V31.5H12.5V15.5Z"
          fill="#FFFFFF"
        />
        <rect x="26.5" y="21.5" width="5.2" height="10" rx="2.6" fill="#FFFFFF" />
        <circle cx="29.1" cy="17.2" r="2.7" fill="#FFFFFF" />
      </svg>
    </span>
  );
}

function GmailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path d="M3.5 6.8V17.5C3.5 18.3 4.2 19 5 19H7V11.1L12 14.8L17 11.1V19H19C19.8 19 20.5 18.3 20.5 17.5V6.8C20.5 5.3 18.8 4.5 17.6 5.4L12 9.6L6.4 5.4C5.2 4.5 3.5 5.3 3.5 6.8Z" fill="#EA4335" />
      <path d="M3.5 8.8V17.5C3.5 18.3 4.2 19 5 19H7V11.1L3.5 8.8Z" fill="#4285F4" />
      <path d="M20.5 8.8V17.5C20.5 18.3 19.8 19 19 19H17V11.1L20.5 8.8Z" fill="#34A853" />
      <path d="M17 11.1L20.5 8.8V6.8C20.5 5.3 18.8 4.5 17.6 5.4L17 5.85V11.1Z" fill="#FBBC05" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#0A66C2" />
      <path
        d="M8.1 10.1V16.8M8.1 7.2V7.3M11.7 16.8V10.1M11.7 12.6C11.7 11.1 12.8 10 14.3 10C15.8 10 16.6 11 16.6 12.7V16.8"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LeetCodeIcon({ size = 21 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
      <path
        d="M14.7 4.2L8.4 10.5C6.7 12.2 6.7 14.9 8.4 16.6C10.1 18.3 12.8 18.3 14.5 16.6L16.3 14.8"
        stroke="#FFA116"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M11.2 13.6H19.4"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M12.1 6.8L14.5 4.4C15.1 3.8 16.1 3.8 16.7 4.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SectionIcon({ name }: { name: "education" | "experience" | "skills" | "awards" }) {
  if (name === "education") {
    return (
      <span className="section-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path d="M3 9.5L12 5L21 9.5L12 14L3 9.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M6.5 11.4V16C6.5 17.5 9 19 12 19C15 19 17.5 17.5 17.5 16V11.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      </span>
    );
  }
  if (name === "experience") {
    return (
      <span className="section-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <rect x="3" y="7" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M8.5 7V5.5C8.5 4.7 9.2 4 10 4H14C14.8 4 15.5 4.7 15.5 5.5V7" stroke="currentColor" strokeWidth="1.9" />
          <path d="M3 12.2H21" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      </span>
    );
  }
  if (name === "skills") {
    return (
      <span className="section-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path d="M8.5 7L4 12L8.5 17M15.5 7L20 12L15.5 17M13.5 5L10.5 19" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  return (
    <span className="section-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <path d="M8 4H16V9C16 11.8 14.2 14 12 14C9.8 14 8 11.8 8 9V4Z" stroke="currentColor" strokeWidth="1.9" />
        <path d="M8 6H5C5 9 6 10.8 8 11.2M16 6H19C19 9 18 10.8 16 11.2M12 14V18M8.5 20H15.5M10 18H14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function YellowSwoosh() {
  return (
    <svg
      className="name-swoosh"
      viewBox="0 0 380 42"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        className="swoosh-path"
        d="M8 29 C86 14, 198 11, 316 20 C328 21, 336 22, 342 22"
        stroke="#F3C943"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <g className="swoosh-bulbs">
        <path className="bulb bulb-1" d="M349 14 L359 6" stroke="#F3C943" strokeWidth="5.2" strokeLinecap="round" />
        <circle className="bulb bulb-1" cx="362" cy="4.5" r="3" fill="#F3C943" />
        <path className="bulb bulb-2" d="M352 21 L368 20" stroke="#F3C943" strokeWidth="5.2" strokeLinecap="round" />
        <circle className="bulb bulb-2" cx="372" cy="19.8" r="3" fill="#F3C943" />
        <path className="bulb bulb-3" d="M348 28 L358 35" stroke="#F3C943" strokeWidth="5.2" strokeLinecap="round" />
        <circle className="bulb bulb-3" cx="361" cy="37" r="3" fill="#F3C943" />
      </g>
    </svg>
  );
}

function HeadingDoodle({ variant = "rays" }: { variant?: "rays" | "arc" | "spark" | "crown" }) {
  if (variant === "arc") {
    return (
      <svg className="heading-doodle doodle-arc" viewBox="0 0 42 22" fill="none" aria-hidden="true">
        <path d="M4 16 C14 4, 28 4, 38 14" stroke="#F3C943" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="38" cy="6" r="2.6" fill="#F3C943" />
      </svg>
    );
  }
  if (variant === "spark") {
    return (
      <svg className="heading-doodle doodle-spark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 4 L19 13 L28 16 L19 19 L16 28 L13 19 L4 16 L13 13 Z" fill="#F3C943" />
      </svg>
    );
  }
  if (variant === "crown") {
    return (
      <svg className="heading-doodle doodle-crown" viewBox="0 0 34 26" fill="none" aria-hidden="true">
        <path d="M5 19 L10 7 L17 15 L24 7 L29 19" stroke="#F3C943" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="17" cy="4.5" r="2.4" fill="#F3C943" />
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
                  stroke="currentColor"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M35.5 8.5 C33.5 5.6 30.2 4 27 4 C22 4 18.8 8 18.8 14 C18.8 20 22 24 27 24 C30.4 24 33.6 22.3 35.5 19.5"
                  stroke="currentColor"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-text">
              <span className="brand-name">Rachit Chaddha</span>
              <span className="brand-sub">Data Engineer · Hyderabad, India</span>
            </span>
          </a>

          <nav aria-label="Main navigation">
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#awards">Awards</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <a className="nav-cta" href="#contact">
              Let&apos;s Connect
              <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
                <path
                  d="M17.5 2.5 L8.8 11.2 M17.5 2.5 L12.1 17.5 L8.8 11.2 L2.5 7.9 L17.5 2.5 Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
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
                    <path d="M4 10 H16 M11 5 L16 10 L11 15" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a className="btn btn-outline" href="#education">
                  Know More
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                    <path d="M10 4 V16 M5 11 L10 16 L15 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              <svg className="paper-plane-doodle" viewBox="0 0 290 100" fill="none" aria-hidden="true">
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

            <a className="scroll-indicator" href="#education" aria-label="Scroll down to Education section">
              <span className="scroll-text">Scroll down</span>
              <span className="scroll-circle" aria-hidden="true">
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
                  <path d="M10 4 V16 M5 11 L10 16 L15 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </section>

          {/* EDUCATION (replaced repetitive About section) */}
          <section className="section" id="education">
            <ScrollReveal>
              <div className="section-intro">
                <div className="heading-with-doodle">
                  <SectionIcon name="education" />
                  <h2>Education</h2>
                  <HeadingDoodle variant="spark" />
                </div>
                <p className="section-sub">
                  Academic foundation in Data Science &amp; Artificial Intelligence.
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
            </ScrollReveal>
          </section>

          {/* EXPERIENCE */}
          <section className="section" id="experience">
            <ScrollReveal>
              <div className="section-intro">
                <div className="heading-with-doodle">
                  <SectionIcon name="experience" />
                  <h2>Experience</h2>
                  <HeadingDoodle variant="rays" />
                </div>
                <p className="section-sub">
                  Production data systems and projects shipped across roles.
                </p>
              </div>
            </ScrollReveal>

            <div className="experience-list">
              {experience.map((job, idx) => (
                <ScrollReveal key={job.company} delay={idx * 70}>
                  <article className="experience-row">
                    <span className="experience-index">0{idx + 1}</span>
                    <div className="experience-content">
                      <div className="experience-meta">
                        <div className="company-heading">
                          <CompanyLogo id={job.id} />
                          <div>
                            <h3>{job.company}</h3>
                            <p className="experience-role">{job.role}</p>
                          </div>
                        </div>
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
                            <span className="tag skill-hover-pill" key={tag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </section>

          {/* SKILLS (3x2 grid) */}
          <section className="section" id="skills">
            <ScrollReveal>
              <div className="section-intro">
                <div className="heading-with-doodle">
                  <SectionIcon name="skills" />
                  <h2>Skills</h2>
                  <HeadingDoodle variant="arc" />
                </div>
                <p className="section-sub">
                  Languages, big-data platforms, cloud storage, and core foundations.
                </p>
              </div>
            </ScrollReveal>

            <div className="skills-grid">
              {skillGroups.map((group, idx) => (
                <ScrollReveal key={group.title} delay={idx * 50}>
                  <div className="skill-card">
                    <h3>{group.title}</h3>
                    <div className="skill-items">
                      {group.items.map((item) => (
                        <span className="skill-pill skill-hover-pill" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>

          {/* AWARDS & BOUNTIES */}
          <section className="section" id="awards">
            <ScrollReveal>
              <div className="section-intro">
                <div className="heading-with-doodle">
                  <SectionIcon name="awards" />
                  <h2>Awards &amp; Bounties</h2>
                  <HeadingDoodle variant="crown" />
                </div>
                <p className="section-sub">
                  Recognition for impact, innovation, and delivery.
                </p>
              </div>
            </ScrollReveal>

            <div className="achievements-grid">
              {achievements.map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 45}>
                  <article className="achievement-row">
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                      {item.href ? (
                        <a
                          className="achievement-link"
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {item.isLeetCode ? <LeetCodeIcon size={15} /> : null}
                          <span>{item.linkLabel}</span>
                        </a>
                      ) : null}
                    </div>
                    {item.badge ? (
                      <a
                        className="achievement-badge"
                        href={DATABRICKS_CERT_URL}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {item.badge}
                      </a>
                    ) : null}
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </section>
        </main>

        {/* CONTACT */}
        <footer className="contact-section" id="contact">
          <ScrollReveal>
            <div className="contact-grid">
              <div>
                <p className="contact-kicker">GET IN TOUCH</p>
                <h2>Let&apos;s build something reliable together.</h2>
                <p className="contact-copy">
                  Always open to discussing data engineering roles, scalable
                  platforms, and thoughtful engineering problems.
                </p>
                <div className="social-icon-row" aria-label="Social links">
                  <a
                    className="social-icon-btn"
                    href={EMAIL_URL}
                    aria-label="Email Rachit Chaddha"
                    title="rachitchaddha1@gmail.com"
                  >
                    <GmailIcon />
                  </a>
                  <a
                    className="social-icon-btn"
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                  >
                    <LinkedInIcon />
                  </a>
                  <a
                    className="social-icon-btn"
                    href={LEETCODE_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LeetCode profile"
                    title="LeetCode"
                  >
                    <LeetCodeIcon size={22} />
                  </a>
                </div>
              </div>

              <div className="contact-actions">
                <a className="btn btn-dark" href={EMAIL_URL}>
                  Email Me
                  <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true">
                    <path d="M4 10 H16 M11 5 L16 10 L11 15" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a className="btn btn-outline" href="/resume.pdf" target="_blank" rel="noreferrer">
                  Download Resume
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                    <path d="M10 4 V13 M6 9 L10 13 L14 9 M4 16 H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </ScrollReveal>

          <div className="footer-bottom">
            <span>© 2026 Rachit Chaddha · Hyderabad, India</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </div>

      <RocketScroller />
    </div>
  );
}
