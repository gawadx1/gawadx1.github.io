import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Heart,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Sparkles,
  Star,
  Sun,
  X as CloseIcon,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FOCUS_HIGHLIGHTS,
  LINKEDIN_POSTS,
  POST_CATEGORIES,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  SKILL_GROUPS,
  type LinkedInPost,
  type PostCategory,
  type ProjectCategory,
  type ProjectItem,
  type SocialLink,
} from './data/portfolio';

function SocialIcon({ kind }: { kind: SocialLink['kind'] }) {
  switch (kind) {
    case 'email':
      return <Mail size={15} strokeWidth={1.75} />;
    case 'github':
      return <Github size={15} strokeWidth={1.75} />;
    case 'linkedin':
      return <Linkedin size={15} strokeWidth={1.75} />;
    case 'kaggle':
      return <Sparkles size={15} strokeWidth={1.75} />;
    case 'x':
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Featured');
  const [activePostCategory, setActivePostCategory] = useState<PostCategory>('Featured');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedPost, setSelectedPost] = useState<LinkedInPost | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!selectedProject && !selectedPost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedPost(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, selectedPost]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Featured') {
      return PROJECTS.filter((p) => p.featured);
    }
    if (activeCategory === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const filteredPosts = useMemo(() => {
    if (activePostCategory === 'Featured') {
      return LINKEDIN_POSTS.filter((p) => p.featured);
    }
    if (activePostCategory === 'All') {
      return LINKEDIN_POSTS;
    }
    return LINKEDIN_POSTS.filter((p) => p.category === activePostCategory);
  }, [activePostCategory]);

  const categoryCount = (cat: ProjectCategory) => {
    if (cat === 'Featured') return PROJECTS.filter((p) => p.featured).length;
    if (cat === 'All') return PROJECTS.length;
    return PROJECTS.filter((p) => p.category === cat).length;
  };

  const postCategoryCount = (cat: PostCategory) => {
    if (cat === 'Featured') return LINKEDIN_POSTS.filter((p) => p.featured).length;
    if (cat === 'All') return LINKEDIN_POSTS.length;
    return LINKEDIN_POSTS.filter((p) => p.category === cat).length;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a href="#about" className="brand">
            {PROFILE.name}
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#highlights">Focus</a>
            <a href="#projects">Projects</a>
            <a href="#writing">Writing</a>
            <a href="#experience">Experience</a>
            <a href="#credentials">CV &amp; Skills</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => window.print()}
              title="Print or save PDF CV"
            >
              <FileText size={13} strokeWidth={1.8} />
              <span>Save CV</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label="Toggle light or dark theme"
              title="Switch appearance"
            >
              {theme === 'light' ? <Moon size={13} /> : <Sun size={13} />}
            </button>
          </div>
        </div>
      </header>

      <main className="layout">
        {/* Left Sticky Sidebar */}
        <aside className="sidebar" aria-label="Profile sidebar">
          <div className="avatar-wrap">
            <img
              src={PROFILE.avatar}
              alt={`${PROFILE.name} portrait`}
              className="avatar-img"
            />
          </div>

          <div className="profile-identity">
            <h1>{PROFILE.name}</h1>
            <p className="profile-role">{PROFILE.role}</p>
            <p className="profile-location">
              <MapPin size={13} strokeWidth={1.75} />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          <div className="availability-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <ul className="social-list">
            {PROFILE.socials.map((item) =>
              item.kind === 'email' ? (
                <li key={item.label}>
                  <button
                    type="button"
                    className="social-item-btn"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                  >
                    <SocialIcon kind={item.kind} />
                    <span>{copiedEmail ? 'Email copied' : item.label}</span>
                    <span className="social-sub">
                      {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                    </span>
                  </button>
                </li>
              ) : (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-item-link"
                  >
                    <SocialIcon kind={item.kind} />
                    <span>{item.label}</span>
                    <span className="social-sub">
                      <ArrowUpRight size={12} />
                    </span>
                  </a>
                </li>
              )
            )}
          </ul>
        </aside>

        {/* Right Editorial Content */}
        <div className="content">
          {/* About */}
          <section id="about" aria-labelledby="about-heading">
            <h2 id="about-heading" className="intro-title">
              Hello!
            </h2>
            <div className="intro-prose">
              <p>
                I am an <strong>Applied AI Engineer</strong> focused on turning
                research into production-ready LLM applications, Retrieval-Augmented
                Generation (RAG) pipelines, multi-agent workflows, and computer vision
                systems.
              </p>
              <p>
                Most recently, I worked as an AI Engineer at{' '}
                <strong>Acwad Technology</strong> building document intelligence
                pipelines, vector retrieval workflows (FAISS, ChromaDB), and AI safety
                guardrails (prompt validation, content filtering, and PII redaction),
                and collaborated with <strong>toco</strong> on chemometric research
                automation for the <strong>COGRAD Laboratory</strong> at the University
                of Manitoba. Previously, I completed four technical internships across
                data engineering (<strong>EJADA</strong>), computer vision (
                <strong>Cellula Technologies</strong>), enterprise software (
                <strong>Petrochemicals Logistic Services Co.</strong>), and Java
                systems (<strong>ITI</strong>).
              </p>
              <p>
                I hold a B.Sc. in Computer Science and Engineering from{' '}
                <strong>Alamein International University</strong> (2022–2026) and
                Machine Learning &amp; NLP Specializations from{' '}
                <strong>DeepLearning.AI</strong>. I share technical deep-dives on LLMs,
                MCP, RAG architectures, and Arabic NLP with 4,700+ followers on{' '}
                <a
                  href="https://www.linkedin.com/in/abdullah-abdalgawwad/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link"
                >
                  LinkedIn
                </a>{' '}
                and open-source projects on{' '}
                <a
                  href="https://github.com/gawadx1"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link"
                >
                  GitHub
                </a>
                .
              </p>
            </div>

            <div className="metrics-strip">
              <div className="metric-card">
                <div className="metric-value">1 Year</div>
                <div className="metric-label">AI Engineering + 4 Internships</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">14 Projects</div>
                <div className="metric-label">AI Systems, CV &amp; Research</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">4,700+</div>
                <div className="metric-label">LinkedIn Tech Followers</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">4 Certs</div>
                <div className="metric-label">DeepLearning.AI &amp; IBM</div>
              </div>
            </div>
          </section>

          {/* Focus & Engineering Highlights */}
          <section id="highlights" aria-labelledby="highlights-heading">
            <div className="section-header">
              <h2 id="highlights-heading" className="section-title">
                Engineering Focus
              </h2>
              <span className="section-kicker">Core themes &amp; collaborations</span>
            </div>

            <div className="highlights-grid">
              {FOCUS_HIGHLIGHTS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="highlight-card"
                >
                  <div className="highlight-top">
                    <span className="highlight-tag" style={{ color: item.accent }}>
                      {item.tag}
                    </span>
                    <ArrowUpRight size={15} color="var(--muted)" />
                  </div>
                  <h3>{item.title}</h3>
                  <div className="highlight-sub">{item.subtitle}</div>
                  <p className="highlight-desc">{item.description}</p>
                </a>
              ))}
            </div>
          </section>

          {/* Projects Catalog */}
          <section id="projects" aria-labelledby="projects-heading">
            <div className="section-header">
              <h2 id="projects-heading" className="section-title">
                Projects
              </h2>
              <span className="section-kicker">
                Showing {filteredProjects.length} of {PROJECTS.length}
              </span>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
              {PROJECT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category} ({categoryCount(category)})
                </button>
              ))}
            </div>

            <div className="project-list">
              {filteredProjects.map((project) => (
                <article key={project.id} className="project-row">
                  <div className="project-meta-row">
                    <span className="project-year">{project.year}</span>
                    <span className="project-category-chip">{project.category}</span>
                    {project.badge && (
                      <span className="project-badge">{project.badge}</span>
                    )}
                    {typeof project.stars === 'number' && project.stars > 0 && (
                      <span
                        className="project-stars"
                        title="GitHub stars"
                        aria-label={`${project.stars} GitHub ${project.stars === 1 ? 'star' : 'stars'}`}
                      >
                        <Star size={12} fill="currentColor" aria-hidden="true" />
                        <span>{project.stars}</span>
                      </span>
                    )}
                  </div>

                  <div className="project-title-row">
                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-actions">
                      <button
                        type="button"
                        className="project-btn primary"
                        onClick={() => setSelectedProject(project)}
                      >
                        Details
                      </button>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-btn"
                        >
                          <Github size={13} />
                          <span>Code</span>
                          <ArrowUpRight size={12} />
                        </a>
                      )}
                      {project.externalUrl && (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-btn"
                        >
                          <Linkedin size={13} />
                          <span>{project.externalLabel ?? 'Post'}</span>
                          <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="project-tldr">
                    <strong>TLDR:</strong> {project.tldr}
                  </p>

                  <div className="tag-row">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Writing & LinkedIn Posts */}
          <section id="writing" aria-labelledby="writing-heading">
            <div className="section-header">
              <h2 id="writing-heading" className="section-title">
                Writing &amp; LinkedIn
              </h2>
              <span className="section-kicker">
                Technical notes &amp; milestones ({filteredPosts.length} of{' '}
                {LINKEDIN_POSTS.length})
              </span>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter LinkedIn posts by topic">
              {POST_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activePostCategory === category}
                  className={`filter-pill ${activePostCategory === category ? 'active' : ''}`}
                  onClick={() => setActivePostCategory(category)}
                >
                  {category} ({postCategoryCount(category)})
                </button>
              ))}
            </div>

            <div className="posts-grid">
              {filteredPosts.map((post) => (
                <article key={post.id} className="post-card">
                  <div>
                    <div className="post-meta">
                      <div className="post-meta-left">
                        <span className="project-category-chip">{post.category}</span>
                        <span>{post.timestamp}</span>
                      </div>
                      <div className="post-stats">
                        <span className="post-stat-item" title="Reactions">
                          <Heart size={12} />
                          <span>{post.reactions}</span>
                        </span>
                        <span className="post-stat-item" title="Comments">
                          <MessageCircle size={12} />
                          <span>{post.comments}</span>
                        </span>
                      </div>
                    </div>

                    <div
                      className={post.lang === 'ar' ? 'post-content-rtl' : undefined}
                      dir={post.lang === 'ar' ? 'rtl' : 'ltr'}
                      lang={post.lang}
                      style={{ marginTop: 12 }}
                    >
                      <h3 className="post-title">{post.title}</h3>
                      <p className="post-summary">{post.summary}</p>
                    </div>

                    <div className="tag-row" style={{ marginTop: 12 }}>
                      {post.topics.map((topic) => (
                        <span key={topic} className="tech-tag">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="post-foot">
                    <button
                      type="button"
                      className="project-btn primary"
                      onClick={() => setSelectedPost(post)}
                    >
                      <BookOpen size={13} />
                      <span>Read post</span>
                    </button>
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noreferrer"
                      className="project-btn"
                    >
                      <Linkedin size={13} />
                      <span>LinkedIn</span>
                      <ArrowUpRight size={12} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section id="experience" aria-labelledby="experience-heading">
            <div className="section-header">
              <h2 id="experience-heading" className="section-title">
                Experience
              </h2>
              <span className="section-kicker">Industry &amp; internships</span>
            </div>

            <div className="exp-list">
              {EXPERIENCE.map((exp) => (
                <article key={`${exp.company}-${exp.period}`} className="exp-card">
                  <div className="exp-head">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <div className="exp-company">{exp.company}</div>
                    </div>
                    <span className="exp-period">{exp.period}</span>
                  </div>
                  <p className="exp-summary">{exp.summary}</p>
                  <ul className="exp-bullets">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="tag-row" style={{ marginTop: 12 }}>
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Education, Certifications & Technical Stack */}
          <section id="credentials" aria-labelledby="credentials-heading">
            <div className="section-header">
              <h2 id="credentials-heading" className="section-title">
                Education &amp; Skills
              </h2>
              <span className="section-kicker">Academic background &amp; tooling</span>
            </div>

            <div className="edu-cert-grid">
              <div className="sub-card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <GraduationCap size={17} color="var(--accent)" />
                  <span>Education</span>
                </h3>
                {EDUCATION.map((edu) => (
                  <div key={edu.institution}>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>
                      {edu.institution}
                    </div>
                    <div
                      style={{
                        fontSize: 13.5,
                        color: 'var(--ink-secondary)',
                        marginTop: 2,
                      }}
                    >
                      {edu.degree}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        color: 'var(--muted)',
                        marginTop: 4,
                      }}
                    >
                      {edu.period}
                    </div>
                    <div className="tag-row" style={{ marginTop: 12 }}>
                      {edu.coursework.map((course) => (
                        <span key={course} className="tech-tag">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="sub-card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Award size={17} color="var(--accent)" />
                  <span>Certifications</span>
                </h3>
                <ul className="cert-list">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.title} className="cert-item">
                      <span className="cert-title">{cert.title}</span>
                      <span className="cert-issuer">{cert.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="skills-grid" style={{ marginTop: 14 }}>
              {SKILL_GROUPS.map((group) => (
                <div key={group.label} className="skill-group-card">
                  <h3 className="skill-group-title">{group.label}</h3>
                  <div className="tag-row">
                    {group.items.map((skill) => (
                      <span key={skill} className="tech-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <div className="project-meta-row">
                  <span className="project-year">{selectedProject.year}</span>
                  <span className="project-category-chip">
                    {selectedProject.category}
                  </span>
                  {selectedProject.badge && (
                    <span className="project-badge">{selectedProject.badge}</span>
                  )}
                </div>
                <h3 id="modal-project-title">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <CloseIcon size={16} />
              </button>
            </div>

            <div className="modal-body">
              <p>
                <strong>Overview:</strong> {selectedProject.tldr}
              </p>
              <ul className="exp-bullets">
                {selectedProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="tag-row">
                {selectedProject.stack.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-foot">
              <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                {selectedProject.metrics ?? 'Open-source & engineering showcase'}
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                {selectedProject.externalUrl && (
                  <a
                    href={selectedProject.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-btn"
                  >
                    <Linkedin size={14} />
                    <span>{selectedProject.externalLabel ?? 'View Post'}</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-btn primary"
                  >
                    <Github size={14} />
                    <span>View Repository</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LinkedIn Post Reader Modal */}
      {selectedPost && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-post-title"
          onClick={() => setSelectedPost(null)}
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div
                dir={selectedPost.lang === 'ar' ? 'rtl' : 'ltr'}
                lang={selectedPost.lang}
                style={{ width: '100%' }}
              >
                <div className="project-meta-row" dir="ltr">
                  <span className="project-category-chip">{selectedPost.category}</span>
                  <span>{selectedPost.timestamp}</span>
                  <span className="post-stat-item">
                    <Heart size={12} />
                    <span>{selectedPost.reactions}</span>
                  </span>
                  <span className="post-stat-item">
                    <MessageCircle size={12} />
                    <span>{selectedPost.comments}</span>
                  </span>
                </div>
                <h3 id="modal-post-title">{selectedPost.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedPost(null)}
                aria-label="Close post reader"
              >
                <CloseIcon size={16} />
              </button>
            </div>

            <div className="modal-body">
              <div
                className={`post-full-body ${
                  selectedPost.lang === 'ar' ? 'post-content-rtl' : ''
                }`}
                dir={selectedPost.lang === 'ar' ? 'rtl' : 'ltr'}
                lang={selectedPost.lang}
              >
                {selectedPost.fullText}
              </div>
              <div className="tag-row">
                {selectedPost.topics.map((topic) => (
                  <span key={topic} className="tech-tag">
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-foot">
              <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                Published on LinkedIn by {PROFILE.name}
              </span>
              <a
                href={selectedPost.url}
                target="_blank"
                rel="noreferrer"
                className="project-btn primary"
              >
                <Linkedin size={14} />
                <span>Open on LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-inner">
          <span>© 2027 {PROFILE.name}</span>
          <div className="footer-links">
            <a href={`mailto:${PROFILE.email}`}>Email</a>
            <a href="https://github.com/gawadx1" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/abdullah-abdalgawwad/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="https://www.kaggle.com/gawadx01" target="_blank" rel="noreferrer">
              Kaggle
            </a>
            <a href="https://x.com/gawadx1" target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
