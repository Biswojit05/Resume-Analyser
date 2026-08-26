import React, { useState, useRef } from "react";
import {
  Sparkles, RefreshCw, Download, Copy, Check,
  AlertTriangle, ChevronDown, ChevronUp, Wand2
} from "lucide-react";
import { generateCVWithGemini } from "../utils/cvGenerator";

const COMPANY_STYLES = [
  { id: "Google", label: "Google", color: "#4285F4", accent: "#EA4335", emoji: "🔵", desc: "Data-driven, STAR bullets, 1-2 pages" },
  { id: "Meta", label: "Meta / Facebook", color: "#0866FF", accent: "#23CF5F", emoji: "🔷", desc: "Aggressive results, billions-scale impact" },
  { id: "NVIDIA", label: "NVIDIA", color: "#76B900", accent: "#1a1a1a", emoji: "🟢", desc: "Deep technical, GPU/ML focus, research" },
  { id: "Apple", label: "Apple", color: "#A2AAAD", accent: "#555555", emoji: "⚪", desc: "Polished, minimal, user-centric design" },
  { id: "Amazon", label: "Amazon", color: "#FF9900", accent: "#232F3E", emoji: "🟠", desc: "Leadership Principles, CAR format, scale" },
  { id: "Microsoft", label: "Microsoft", color: "#00A4EF", accent: "#7FBA00", emoji: "🔵", desc: "Azure-driven, collaborative, growth mindset" },
  { id: "Netflix", label: "Netflix", color: "#E50914", accent: "#B20710", emoji: "🔴", desc: "Senior autonomy, high ownership, impact" },
];

// A mock generated CV for Demo Mode (no API key)
const MOCK_CV_GOOGLE = {
  candidateName: "Jordan Kim",
  email: "jordan.kim@gmail.com",
  phone: "+1 (650) 203-4821",
  location: "Mountain View, CA",
  linkedin: "linkedin.com/in/jordan-kim-eng",
  github: "github.com/jordankim-dev",
  companyStyle: "Google",
  targetRole: "Senior Software Engineer — Infrastructure",
  summary: "Senior Software Engineer with 7+ years of experience designing and operating distributed infrastructure systems at scale. Expert in Go, C++, Kubernetes, and large-scale distributed databases. Demonstrated track record of reducing system latency by 35%+ through algorithmic optimizations and architectural redesigns.",
  experience: [
    {
      title: "Staff Software Engineer",
      company: "CloudBurst Systems",
      duration: "Jan 2022 – Present",
      location: "San Jose, CA",
      bullets: [
        "Architected a multi-region distributed caching layer using Raft consensus, serving 18B requests/day with 99.999% uptime across 12 geographic zones.",
        "Reduced P99 API latency from 340ms to 95ms by redesigning the query planner to use vectorized execution, improving throughput by 3.6×.",
        "Led a team of 8 engineers in a cross-org reliability initiative, reducing incident MTTR by 42% through automated runbook integration and SLO-driven alerting."
      ]
    },
    {
      title: "Senior Software Engineer",
      company: "DataStream Inc.",
      duration: "Jun 2019 – Dec 2021",
      location: "Sunnyvale, CA",
      bullets: [
        "Built a real-time stream processing pipeline using Apache Flink and Kafka, processing 2M+ events/second with sub-100ms end-to-end latency.",
        "Designed and owned the migration of 40+ microservices from bare-metal to Kubernetes (GKE), cutting infrastructure costs by $1.2M annually.",
        "Implemented load shedding and circuit-breaker patterns reducing cascading failures across 15 downstream services by 91%."
      ]
    },
    {
      title: "Software Engineer II",
      company: "OpenRoute Labs",
      duration: "Aug 2017 – May 2019",
      location: "Seattle, WA",
      bullets: [
        "Developed a distributed task scheduler in Go, managing 500k+ concurrent jobs and achieving 99.9% on-time execution SLA.",
        "Collaborated with ML platform team to ship a feature store serving 12 production ML models with low-latency (<10ms p50) vector retrieval."
      ]
    }
  ],
  education: [
    {
      degree: "M.S. Computer Science",
      institution: "Stanford University",
      duration: "2015 – 2017",
      details: "Concentration: Distributed Systems & Databases. GPA: 3.92/4.0"
    },
    {
      degree: "B.S. Computer Engineering",
      institution: "University of Michigan",
      duration: "2011 – 2015",
      details: "Magna Cum Laude. Dean's List all semesters."
    }
  ],
  skills: {
    "Languages": ["Go", "C++", "Python", "SQL", "Bash"],
    "Frameworks & Libraries": ["Kubernetes", "Apache Kafka", "Apache Flink", "gRPC", "Protocol Buffers"],
    "Cloud & Infrastructure": ["Google Cloud Platform (GCP)", "AWS (EC2, S3, RDS)", "Terraform", "Helm", "Docker"],
    "Tools & Platforms": ["Prometheus", "Grafana", "BigQuery", "Spanner", "Bigtable", "Git"]
  },
  projects: [
    {
      name: "DistroCache — Open Source Distributed Cache",
      description: "Engineered a Raft-based distributed cache with pluggable backends (Redis, Memcached). Achieved 2M ops/sec on commodity hardware. 1.4k+ GitHub stars."
    }
  ],
  certifications: ["Google Cloud Professional Cloud Architect (2023)", "CKAD: Certified Kubernetes Application Developer (2022)"],
  styleTips: [
    "Lead every bullet with a strong action verb (Architected, Reduced, Designed) — avoid passive constructions like 'Was responsible for'.",
    "For Google's Infrastructure role, ensure at least 60% of bullets contain numerical scale metrics (QPS, latency, availability %) — Google's bar for quantification is extremely high."
  ]
};

function CVPreview({ cv, companyId }) {
  const company = COMPANY_STYLES.find(c => c.id === companyId) || COMPANY_STYLES[0];
  const previewRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const handleCopyText = () => {
    // Build plain text version
    let text = `${cv.candidateName}\n${cv.email} | ${cv.phone} | ${cv.location}\n`;
    if (cv.linkedin) text += `${cv.linkedin}\n`;
    if (cv.github) text += `${cv.github}\n`;
    text += `\nTARGET ROLE: ${cv.targetRole}\n\nSUMMARY\n${cv.summary}\n`;
    text += `\nEXPERIENCE\n`;
    cv.experience?.forEach(exp => {
      text += `\n${exp.title} | ${exp.company} | ${exp.duration}\n`;
      exp.bullets?.forEach(b => { text += `• ${b}\n`; });
    });
    text += `\nEDUCATION\n`;
    cv.education?.forEach(edu => {
      text += `${edu.degree}, ${edu.institution} (${edu.duration})\n${edu.details || ""}\n`;
    });
    text += `\nSKILLS\n`;
    Object.entries(cv.skills || {}).forEach(([cat, items]) => {
      text += `${cat}: ${items.join(", ")}\n`;
    });
    if (cv.projects?.length) {
      text += `\nPROJECTS\n`;
      cv.projects.forEach(p => { text += `${p.name}: ${p.description}\n`; });
    }
    if (cv.certifications?.length) {
      text += `\nCERTIFICATIONS\n${cv.certifications.join("\n")}\n`;
    }
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="cv-preview-wrapper" ref={previewRef}>
      <div className="cv-preview-actions">
        <div className="cv-company-badge" style={{ borderColor: company.color, color: company.color }}>
          {company.emoji} Generated in {company.label} Style
        </div>
        <button className="btn-copy-cv" onClick={handleCopyText}>
          {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy as Plain Text</>}
        </button>
      </div>

      <div className="cv-document">
        {/* CV Header */}
        <div className="cv-header" style={{ borderBottomColor: company.color }}>
          <h1 className="cv-name">{cv.candidateName}</h1>
          <div className="cv-target-role" style={{ color: company.color }}>{cv.targetRole}</div>
          <div className="cv-contact-row">
            {cv.email && <span>📧 {cv.email}</span>}
            {cv.phone && <span>📱 {cv.phone}</span>}
            {cv.location && <span>📍 {cv.location}</span>}
            {cv.linkedin && <span>🔗 {cv.linkedin}</span>}
            {cv.github && <span>💻 {cv.github}</span>}
          </div>
        </div>

        {/* Summary */}
        {cv.summary && (
          <div className="cv-section">
            <div className="cv-section-title" style={{ borderBottomColor: company.color }}>PROFESSIONAL SUMMARY</div>
            <p className="cv-summary-text">{cv.summary}</p>
          </div>
        )}

        {/* Experience */}
        {cv.experience?.length > 0 && (
          <div className="cv-section">
            <div className="cv-section-title" style={{ borderBottomColor: company.color }}>EXPERIENCE</div>
            {cv.experience.map((exp, i) => (
              <div key={i} className="cv-exp-item">
                <div className="cv-exp-header">
                  <div>
                    <span className="cv-exp-title">{exp.title}</span>
                    <span className="cv-exp-company"> · {exp.company}</span>
                  </div>
                  <div className="cv-exp-meta">
                    <span>{exp.duration}</span>
                    {exp.location && <span> | {exp.location}</span>}
                  </div>
                </div>
                <ul className="cv-bullets">
                  {exp.bullets?.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {cv.skills && (
          <div className="cv-section">
            <div className="cv-section-title" style={{ borderBottomColor: company.color }}>TECHNICAL SKILLS</div>
            <div className="cv-skills-grid">
              {Object.entries(cv.skills).map(([cat, items]) => (
                <div key={cat} className="cv-skill-row">
                  <span className="cv-skill-cat">{cat}:</span>
                  <span className="cv-skill-items">{Array.isArray(items) ? items.join(", ") : items}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {cv.education?.length > 0 && (
          <div className="cv-section">
            <div className="cv-section-title" style={{ borderBottomColor: company.color }}>EDUCATION</div>
            {cv.education.map((edu, i) => (
              <div key={i} className="cv-edu-item">
                <div className="cv-edu-header">
                  <span className="cv-exp-title">{edu.degree}</span>
                  <span className="cv-edu-duration">{edu.duration}</span>
                </div>
                <div className="cv-edu-institution">{edu.institution}</div>
                {edu.details && <div className="cv-edu-details">{edu.details}</div>}
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {cv.projects?.length > 0 && (
          <div className="cv-section">
            <div className="cv-section-title" style={{ borderBottomColor: company.color }}>NOTABLE PROJECTS</div>
            {cv.projects.map((proj, i) => (
              <div key={i} className="cv-project-item">
                <span className="cv-project-name">{proj.name}</span>
                <span className="cv-project-desc"> — {proj.description}</span>
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {cv.certifications?.length > 0 && (
          <div className="cv-section">
            <div className="cv-section-title" style={{ borderBottomColor: company.color }}>CERTIFICATIONS & PUBLICATIONS</div>
            <ul className="cv-cert-list">
              {cv.certifications.map((cert, i) => <li key={i}>{cert}</li>)}
            </ul>
          </div>
        )}

        {/* Style Tips Panel */}
        {cv.styleTips?.length > 0 && (
          <div className="cv-tips-panel">
            <div className="cv-tips-title">
              <Wand2 size={14} /> {company.label} Style Tips for You
            </div>
            <ul className="cv-tips-list">
              {cv.styleTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

// Section accordion — defined at MODULE SCOPE so it is never recreated on re-render.
// If defined inside CVGeneratorPage, every state change (e.g. typing) would recreate
// this component causing React to unmount/remount inputs and lose focus.
function Section({ id, title, children, expandedSection, setExpandedSection }) {
  const isOpen = expandedSection === id;
  return (
    <div className="cv-form-section">
      <button
        className={`cv-form-section-header ${isOpen ? "open" : ""}`}
        onClick={() => setExpandedSection(isOpen ? null : id)}
      >
        <span>{title}</span>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {isOpen && <div className="cv-form-section-body">{children}</div>}
    </div>
  );
}

export default function CVGeneratorPage({ apiKey, isLiveMode }) {
  const [selectedCompany, setSelectedCompany] = useState("Google");
  const [targetRole, setTargetRole] = useState("Senior Software Engineer");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [generatedCV, setGeneratedCV] = useState(null);
  const [expandedSection, setExpandedSection] = useState("personal");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    yearsOfExperience: "",
    education: "",
    skills: "",
    workExperience: "",
    projects: "",
    achievements: "",
    certifications: ""
  });

  const updateField = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));

  const handleGenerate = async () => {
    const required = ["fullName", "email", "yearsOfExperience", "education", "skills", "workExperience"];
    const missing = required.filter(f => !formData[f].trim());
    if (missing.length > 0) {
      setError(`Please fill in required fields: ${missing.join(", ")}`);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      if (isLiveMode && apiKey) {
        const result = await generateCVWithGemini(apiKey, formData, selectedCompany, targetRole);
        setGeneratedCV(result);
      } else {
        // Demo mode — show a pre-built high-quality example
        await new Promise(r => setTimeout(r, 2200));
        setGeneratedCV({ ...MOCK_CV_GOOGLE, companyStyle: selectedCompany, targetRole });
      }
    } catch (err) {
      setError(err.message || "Failed to generate CV.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadDemo = () => {
    setFormData({
      fullName: "Jordan Kim",
      email: "jordan.kim@gmail.com",
      phone: "+1 (650) 203-4821",
      location: "Mountain View, CA",
      linkedin: "linkedin.com/in/jordan-kim-eng",
      github: "github.com/jordankim-dev",
      yearsOfExperience: "7",
      education: "M.S. Computer Science, Stanford University (2015-2017). B.S. Computer Engineering, University of Michigan (2011-2015), Magna Cum Laude.",
      skills: "Go, C++, Python, SQL, Kubernetes, Apache Kafka, Flink, gRPC, GCP, AWS, Terraform, Prometheus, Grafana, BigQuery, Spanner",
      workExperience: "Staff Software Engineer at CloudBurst Systems (2022-Present): led distributed caching architecture serving 18B daily requests. Senior SWE at DataStream Inc (2019-2021): built real-time stream processing pipelines at 2M events/second. SWE II at OpenRoute Labs (2017-2019): distributed task scheduler in Go managing 500k+ concurrent jobs.",
      projects: "DistroCache: open-source Raft-based distributed cache achieving 2M ops/sec, 1.4k GitHub stars.",
      achievements: "Reduced P99 latency from 340ms to 95ms (3.6x improvement). Cut infrastructure costs $1.2M/yr. Reduced incident MTTR by 42%.",
      certifications: "Google Cloud Professional Cloud Architect (2023), CKAD (2022)"
    });
    setSelectedCompany("Google");
    setTargetRole("Senior Software Engineer — Infrastructure");
    setError(null);
  };


  return (
    <div className="cv-generator-page">
      <div className="cv-generator-two-col">
        {/* LEFT: Form Panel */}
        <div className="glass-card cv-form-panel">
          <h2 className="card-title" style={{ color: "#a78bfa" }}>
            <Wand2 size={20} /> AI CV Generator
          </h2>
          <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "1.5rem", lineHeight: "1.5" }}>
            Input your profile details, choose a target company style, and our finetuned AI will generate a FAANG-caliber CV using hiring patterns from top tech companies.
          </p>

          {/* Company Style Selector */}
          <div className="company-selector-grid">
            {COMPANY_STYLES.map(c => (
              <button
                key={c.id}
                className={`company-btn ${selectedCompany === c.id ? "selected" : ""}`}
                style={selectedCompany === c.id ? { borderColor: c.color, boxShadow: `0 0 12px ${c.color}44` } : {}}
                onClick={() => setSelectedCompany(c.id)}
              >
                <span className="company-emoji">{c.emoji}</span>
                <span className="company-name">{c.label}</span>
                <span className="company-desc">{c.desc}</span>
              </button>
            ))}
          </div>

          {/* Target Role */}
          <div className="textarea-container" style={{ marginBottom: "1rem" }}>
            <label className="textarea-label">TARGET ROLE / JOB TITLE</label>
            <input
              type="text"
              className="styled-input"
              placeholder="e.g. Senior Software Engineer, ML Research Scientist..."
              value={targetRole}
              onChange={e => setTargetRole(e.target.value)}
            />
          </div>

          {/* Accordion Form */}
          <Section id="personal" title="📋 Personal Information" expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
            <div className="form-two-col">
              <div className="textarea-container">
                <label className="textarea-label">FULL NAME *</label>
                <input type="text" className="styled-input" placeholder="Jane Doe" value={formData.fullName} onChange={e => updateField("fullName", e.target.value)} />
              </div>
              <div className="textarea-container">
                <label className="textarea-label">EMAIL *</label>
                <input type="email" className="styled-input" placeholder="jane@example.com" value={formData.email} onChange={e => updateField("email", e.target.value)} />
              </div>
              <div className="textarea-container">
                <label className="textarea-label">PHONE</label>
                <input type="text" className="styled-input" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={e => updateField("phone", e.target.value)} />
              </div>
              <div className="textarea-container">
                <label className="textarea-label">LOCATION</label>
                <input type="text" className="styled-input" placeholder="San Francisco, CA" value={formData.location} onChange={e => updateField("location", e.target.value)} />
              </div>
              <div className="textarea-container">
                <label className="textarea-label">LINKEDIN URL</label>
                <input type="text" className="styled-input" placeholder="linkedin.com/in/your-profile" value={formData.linkedin} onChange={e => updateField("linkedin", e.target.value)} />
              </div>
              <div className="textarea-container">
                <label className="textarea-label">GITHUB / PORTFOLIO</label>
                <input type="text" className="styled-input" placeholder="github.com/yourusername" value={formData.github} onChange={e => updateField("github", e.target.value)} />
              </div>
            </div>
          </Section>

          <Section id="background" title="🎓 Education & Experience Level" expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
            <div className="textarea-container" style={{ marginBottom: "1rem" }}>
              <label className="textarea-label">YEARS OF EXPERIENCE *</label>
              <input type="number" className="styled-input" placeholder="e.g. 5" value={formData.yearsOfExperience} onChange={e => updateField("yearsOfExperience", e.target.value)} />
            </div>
            <div className="textarea-container">
              <label className="textarea-label">EDUCATION HISTORY *</label>
              <textarea className="styled-textarea" style={{ minHeight: "80px" }} placeholder="e.g. M.S. Computer Science, Stanford University (2019-2021)..." value={formData.education} onChange={e => updateField("education", e.target.value)} />
            </div>
          </Section>

          <Section id="skills" title="⚙️ Skills & Technologies" expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
            <div className="textarea-container">
              <label className="textarea-label">SKILLS & TECH STACK * (comma-separated)</label>
              <textarea className="styled-textarea" style={{ minHeight: "80px" }} placeholder="Python, Go, Kubernetes, React, TensorFlow, AWS, PyTorch, GraphQL..." value={formData.skills} onChange={e => updateField("skills", e.target.value)} />
            </div>
          </Section>

          <Section id="experience" title="💼 Work Experience" expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
            <div className="textarea-container">
              <label className="textarea-label">DESCRIBE YOUR WORK EXPERIENCE * (AI will structure it)</label>
              <textarea className="styled-textarea" style={{ minHeight: "140px" }} placeholder="e.g. Senior Engineer at Stripe (2021-Present): built real-time payment fraud detection. SWE at Uber (2019-2021): optimized dispatch engine reducing ETA errors by 30%..." value={formData.workExperience} onChange={e => updateField("workExperience", e.target.value)} />
            </div>
          </Section>

          <Section id="extras" title="🚀 Projects, Achievements & Certifications" expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
            <div className="textarea-container" style={{ marginBottom: "1rem" }}>
              <label className="textarea-label">KEY PROJECTS</label>
              <textarea className="styled-textarea" style={{ minHeight: "80px" }} placeholder="Open source libraries, research projects, side projects with impact..." value={formData.projects} onChange={e => updateField("projects", e.target.value)} />
            </div>
            <div className="textarea-container" style={{ marginBottom: "1rem" }}>
              <label className="textarea-label">NOTABLE ACHIEVEMENTS & METRICS</label>
              <textarea className="styled-textarea" style={{ minHeight: "80px" }} placeholder="Reduced latency by 40%, shipped feature to 100M users, won hackathon..." value={formData.achievements} onChange={e => updateField("achievements", e.target.value)} />
            </div>
            <div className="textarea-container">
              <label className="textarea-label">CERTIFICATIONS / PUBLICATIONS</label>
              <textarea className="styled-textarea" style={{ minHeight: "60px" }} placeholder="AWS Certified Solutions Architect, published paper in NeurIPS 2023..." value={formData.certifications} onChange={e => updateField("certifications", e.target.value)} />
            </div>
          </Section>

          {/* Actions */}
          <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
            <button className="btn-analyze-gradient" onClick={handleGenerate} disabled={isLoading} style={{ flex: 1 }}>
              {isLoading
                ? <><RefreshCw size={18} /> Generating FAANG-Grade CV...</>
                : <><Sparkles size={18} /> Generate AI CV</>
              }
            </button>
            <button
              onClick={handleLoadDemo}
              style={{
                background: "rgba(167, 139, 250, 0.1)",
                border: "1px solid rgba(167, 139, 250, 0.3)",
                color: "#a78bfa",
                padding: "0.75rem 1.25rem",
                borderRadius: "14px",
                cursor: "pointer",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "0.9rem",
                whiteSpace: "nowrap"
              }}
            >
              Load Demo
            </button>
          </div>

          {error && (
            <div style={{
              background: "rgba(255,62,62,0.1)",
              border: "1px solid rgba(255,62,62,0.3)",
              padding: "0.85rem 1rem",
              borderRadius: "12px",
              color: "#ff8888",
              fontSize: "0.9rem",
              display: "flex",
              gap: "0.5rem",
              alignItems: "flex-start",
              marginTop: "1rem"
            }}>
              <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: "2px" }} />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* RIGHT: Preview Panel */}
        <div className="glass-card cv-preview-panel">
          {isLoading ? (
            <div className="analysis-loading-state">
              <div className="glow-spinner" style={{ borderLeftColor: "#a78bfa" }}></div>
              <div className="loading-text">Crafting your FAANG-Style CV...</div>
              <div className="loading-subtext">Applying {selectedCompany} hiring standards & formatting guidelines</div>
            </div>
          ) : generatedCV ? (
            <CVPreview cv={generatedCV} companyId={selectedCompany} />
          ) : (
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", minHeight: "500px", textAlign: "center",
              color: "var(--text-secondary)", padding: "2rem"
            }}>
              <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🏆</div>
              <h3 style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)", marginBottom: "0.75rem", fontSize: "1.4rem" }}>
                FAANG-Grade CV Generator
              </h3>
              <p style={{ maxWidth: "380px", fontSize: "0.95rem", lineHeight: "1.6" }}>
                Fill in your profile details on the left, choose a target company style (Google, Meta, NVIDIA…), and our AI will generate a polished, ATS-optimized CV modeled after top tech company hiring standards.
              </p>
              <div style={{ marginTop: "2rem", display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
                {COMPANY_STYLES.map(c => (
                  <span key={c.id} style={{
                    padding: "0.3rem 0.75rem",
                    borderRadius: "20px",
                    border: `1px solid ${c.color}44`,
                    background: `${c.color}11`,
                    color: c.color,
                    fontSize: "0.8rem",
                    fontWeight: 600
                  }}>
                    {c.emoji} {c.label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
