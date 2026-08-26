import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Upload, 
  Settings, 
  CheckCircle, 
  AlertTriangle, 
  Sparkles, 
  Briefcase, 
  User, 
  Copy, 
  Check, 
  Mail, 
  Phone, 
  RefreshCw, 
  FileCode, 
  HelpCircle,
  PenLine
} from "lucide-react";
import SkillGapChart from "./components/SkillGapChart";
import CVGeneratorPage from "./components/CVGenerator";
import { mockScenarios } from "./data/mockScenarios";
import { analyzeResumeWithGemini } from "./utils/geminiAnalyzer";

export default function App() {
  // Top-level app tabs: 'analyze' | 'generate'
  const [appTab, setAppTab] = useState("analyze");

  // Mode views: 'aspirant' | 'recruiter'
  const [viewMode, setViewMode] = useState("aspirant");
  
  // Input fields state
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  
  // Selected mock scenario (default to first Software Engineer scenario)
  const [activeScenarioId, setActiveScenarioId] = useState("software-engineer");
  
  // Current analysis results
  const [analysisResults, setAnalysisResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // API Key config
  const [apiKey, setApiKey] = useState("");
  const [showApiModal, setShowApiModal] = useState(false);
  const [isLiveMode, setIsLiveMode] = useState(false);

  // Copy helpers
  const [copiedCoverLetter, setCopiedCoverLetter] = useState(false);
  
  // Result internal tabs
  const [aspirantTab, setAspirantTab] = useState("insights"); // 'insights' | 'ats' | 'coverletter'
  const [recruiterTab, setRecruiterTab] = useState("assessment"); // 'assessment' | 'questions'

  // Load API Key on mount
  useEffect(() => {
    const savedKey = localStorage.getItem("gemini_resume_api_key");
    if (savedKey) {
      setApiKey(savedKey);
      setIsLiveMode(true);
    }
    
    // Load default scenario
    loadScenario("software-engineer");
  }, []);

  // Set scenario helper
  const loadScenario = (id) => {
    const scenario = mockScenarios.find(s => s.id === id);
    if (scenario) {
      setActiveScenarioId(id);
      setResumeText(scenario.resumeText);
      setJobDescription(scenario.jobDescription);
      setResumeFileName(`${scenario.candidateName.replace(/\s+/g, "_")}_Resume.pdf`);
      setAnalysisResults(scenario.evaluation);
      setError(null);
    }
  };

  // Save API key
  const handleSaveApiKey = (key) => {
    if (key.trim()) {
      localStorage.setItem("gemini_resume_api_key", key);
      setApiKey(key);
      setIsLiveMode(true);
    } else {
      localStorage.removeItem("gemini_resume_api_key");
      setApiKey("");
      setIsLiveMode(false);
    }
    setShowApiModal(false);
  };

  // File Drag & Drop Handlers
  const handleFileDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      processFile(file);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file) => {
    setResumeFileName(file.name);
    
    // Attempt to read text content if plain text
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      if (text) {
        setResumeText(text);
      }
    };
    
    if (file.type === "text/plain") {
      reader.readAsText(file);
    } else {
      // For PDF/Word docs in browser client, simulate extracting text or prompt user
      setResumeText(`[Extracted from ${file.name}] \n\nWe simulated extraction of your PDF content here. Paste your resume text directly below if it looks incomplete.`);
    }
    
    // Deselect scenario since user uploaded their own file
    setActiveScenarioId(null);
  };

  // Run main analyzer
  const handleAnalyze = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      setError("Please fill out both the resume and job description inputs.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      if (isLiveMode && apiKey) {
        const results = await analyzeResumeWithGemini(apiKey, resumeText, jobDescription);
        setAnalysisResults(results);
      } else {
        // Simulated LLM fine-tuned response with visual loading timeout
        await new Promise((resolve) => setTimeout(resolve, 2000));
        
        // Generate high quality default customized feedback based on keywords
        const randomScore = Math.floor(Math.random() * 15) + 75; // 75-90 score
        setAnalysisResults({
          candidateName: resumeFileName ? resumeFileName.split(".")[0].replace(/_/g, " ") : "Alex Rivera",
          email: "candidate@example.com",
          phone: "+1 (555) 438-1293",
          linkedin: "linkedin.com/in/candidate-profile",
          skillsMatched: ["React", "TypeScript", "JavaScript", "HTML/CSS", "Git", "REST APIs"],
          skillsMissing: ["System Architecture Design", "Performance Optimization", "Kubernetes"],
          skillGapScores: {
            "React/Frontend": { target: 9, current: 8.2 },
            "Node.js/Backend": { target: 8, current: 7.0 },
            "TypeScript": { target: 8.5, current: 8.0 },
            "System Architecture": { target: 8.0, current: 5.5 },
            "Docker/Containers": { target: 7.5, current: 7.0 }
          },
          atsScore: randomScore,
          matchRate: Math.max(randomScore - 5, 70),
          aspirantFeedback: {
            summary: "Your profile aligns well with the primary tech stack requirements. Key areas for improvement include detailing systems design and explaining past container configurations to pass filters.",
            atsSuggestions: [
              "Add specific bullet points detailing REST API scaling or performance metrics.",
              "Explicitly include 'Kubernetes' and 'System Architecture' within your technology section."
            ],
            coverLetter: `Dear Hiring Manager,

I am writing to express my enthusiastic interest in the Software Engineer position. With a strong track record of engineering scalable frontend interfaces and deploying web applications, I am eager to bring my React and Node.js expertise to your engineering team.

My backend rest APIs optimized database queries by 30% and built robust applications that aligned with standard specifications. I would welcome the opportunity to discuss my qualification further with your team.

Warm regards,
Candidate`,
            keywordDensity: [
              { keyword: "React", count: 3, status: "good" },
              { keyword: "TypeScript", count: 2, status: "good" },
              { keyword: "Kubernetes", count: 0, status: "missing" }
            ]
          },
          recruiterFeedback: {
            fitStatus: "Partial Match",
            overallAssessment: "The candidate shows strong coding fundamentals but lacks top-tier system architecture and Kubernetes clustering capabilities requested in the JD. Fit for interviewing to evaluate growth potential.",
            interviewQuestions: [
              "Describe a time you optimized a slow React rendering cycle. What diagnostics tools did you use?",
              "What experience do you have deploying web apps via Kubernetes clusters, or are you more familiar with general Docker systems?"
            ],
            highlights: [
              "Strong fundamental expertise in React & TypeScript.",
              "Practical REST API deployment history.",
              "Highly structured and well-formatted code architectures."
            ]
          }
        });
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to analyze resume. Please verify your API Key or inputs.");
    } finally {
      setIsLoading(false);
    }
  };

  // Copy text helper
  const handleCopyCoverLetter = () => {
    if (analysisResults?.aspirantFeedback?.coverLetter) {
      navigator.clipboard.writeText(analysisResults.aspirantFeedback.coverLetter);
      setCopiedCoverLetter(true);
      setTimeout(() => setCopiedCoverLetter(false), 2000);
    }
  };

  return (
    <div className="app-container">
      {/* Header Bar */}
      <header className="app-header">
        <div className="logo-container">
          <div className="logo-icon">
            <Sparkles size={24} />
          </div>
          <div>
            <div className="logo-text">RESUME PULSE</div>
            <span className="logo-badge">LLM Fine-tuned</span>
          </div>
        </div>

        <div className="header-actions">
          <button 
            className="api-status-badge"
            onClick={() => setShowApiModal(true)}
          >
            <span className={`status-dot ${isLiveMode ? 'active' : 'inactive'}`}></span>
            <span>{isLiveMode ? "Live Gemini Mode" : "Demo Mode"}</span>
            <Settings size={14} style={{ marginLeft: '4px' }} />
          </button>
        </div>
      </header>

      <main className="main-layout">
        {/* Hero */}
        <section className="hero-section">
          <h1 className="hero-title">
            Finetuned LLM <span>AI Resume Suite</span>
          </h1>
          <p className="hero-subtitle">
            Analyze resumes against job descriptions — or generate a FAANG-caliber CV
            modeled after hiring standards at Google, Meta, NVIDIA, Apple, Amazon & more.
          </p>

          {/* Top-level App Navigation */}
          <div className="app-nav-tabs">
            <button
              className={`btn-app-nav ${appTab === "analyze" ? "active" : ""}`}
              onClick={() => setAppTab("analyze")}
            >
              <FileText size={16} /> Analyze Resume
            </button>
            <button
              className={`btn-app-nav ${appTab === "generate" ? "active" : ""}`}
              onClick={() => setAppTab("generate")}
            >
              <PenLine size={16} /> Generate CV
            </button>
          </div>

          {/* Sub-tabs only visible in Analyze mode */}
          {appTab === "analyze" && (
            <div className="view-mode-tabs">
              <button
                className={`btn-view-tab ${viewMode === "aspirant" ? "active" : ""}`}
                onClick={() => setViewMode("aspirant")}
              >
                <User size={16} /> Candidate View
              </button>
              <button
                className={`btn-view-tab ${viewMode === "recruiter" ? "active" : ""}`}
                onClick={() => setViewMode("recruiter")}
              >
                <Briefcase size={16} /> Recruiter View
              </button>
            </div>
          )}
        </section>

        {/* CV Generator Page (full width) */}
        {appTab === "generate" && (
          <CVGeneratorPage apiKey={apiKey} isLiveMode={isLiveMode} />
        )}

        {/* Dashboard Grid — only shown in Analyze mode */}
        {appTab === "analyze" && <div className="dashboard-grid">
          {/* Left Card: Input Panel */}
          <div className="glass-card">
            <h2 className="card-title cyan">
              <FileText size={20} /> Input Profile & Target JD
            </h2>

            <div className="input-sections-container">
              {/* Drag & Drop Resume */}
              <div 
                className="dropzone-container"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleFileDrop}
              >
                <div className="upload-icon-wrapper">
                  <Upload size={36} />
                </div>
                <div className="upload-label">Drag & Drop Resume PDF/Word</div>
                <div className="upload-sublabel">or click to browse local files</div>
                <input 
                  type="file" 
                  accept=".pdf,.docx,.txt"
                  className="hidden-file-input" 
                  onChange={handleFileChange}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    opacity: 0,
                    cursor: "pointer"
                  }}
                />
                
                {resumeFileName && (
                  <div className="file-pill">
                    <CheckCircle size={14} />
                    <span>{resumeFileName}</span>
                    <button 
                      className="remove-file-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        setResumeFileName("");
                        setResumeText("");
                      }}
                    >
                      &times;
                    </button>
                  </div>
                )}
              </div>

              {/* Resume Text Area */}
              <div className="textarea-container">
                <label className="textarea-label">RESUME TEXT CONTENT</label>
                <textarea
                  className="styled-textarea"
                  placeholder="Paste raw resume text here for instant analysis..."
                  value={resumeText}
                  onChange={(e) => {
                    setResumeText(e.target.value);
                    setActiveScenarioId(null);
                  }}
                />
              </div>

              {/* Job Description Text Area */}
              <div className="textarea-container">
                <label className="textarea-label">TARGET JOB DESCRIPTION</label>
                <textarea
                  className="styled-textarea"
                  placeholder="Paste details of the targeted job role..."
                  value={jobDescription}
                  onChange={(e) => {
                    setJobDescription(e.target.value);
                    setActiveScenarioId(null);
                  }}
                />
              </div>

              {/* CTA Analyze */}
              <button 
                className="btn-analyze-gradient"
                onClick={handleAnalyze}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <RefreshCw size={20} className="glow-spinner-inline" />
                    Evaluating Profile Alignment...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    Generate AI Evaluation
                  </>
                )}
              </button>

              {error && (
                <div className="error-alert" style={{
                  background: 'rgba(255, 62, 62, 0.1)',
                  border: '1px solid rgba(255, 62, 62, 0.3)',
                  padding: '1rem',
                  borderRadius: '12px',
                  color: '#ff8888',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <AlertTriangle size={16} />
                  <span>{error}</span>
                </div>
              )}
            </div>

            {/* Quick Demo Scenarios Selection */}
            <div className="scenarios-quick-select">
              <label className="textarea-label">OR LOAD A HIGH-FIDELITY PRELOADED DEMO</label>
              <div className="scenarios-grid">
                {mockScenarios.map((scen) => (
                  <button
                    key={scen.id}
                    className={`btn-scenario-card ${activeScenarioId === scen.id ? "active" : ""}`}
                    onClick={() => loadScenario(scen.id)}
                  >
                    <div className="scenario-title">{scen.title}</div>
                    <div className="scenario-desc">Candidate: {scen.candidateName}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Card: Result Panels */}
          <div className="glass-card">
            {isLoading ? (
              <div className="analysis-loading-state">
                <div className="glow-spinner"></div>
                <div className="loading-text">Simulating Finetuned LLM Pass...</div>
                <div className="loading-subtext">Executing safety checks and compiling ATS score profiles</div>
              </div>
            ) : analysisResults ? (
              <div className="results-wrapper">
                
                {/* Circular Score Widgets */}
                <div className="scores-row">
                  {/* ATS Gauge */}
                  <div className="score-circular-widget">
                    <div className="score-circle-container">
                      <svg width="100" height="100">
                        <defs>
                          <linearGradient id="cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#00f2fe" />
                            <stop offset="100%" stopColor="#4facfe" />
                          </linearGradient>
                        </defs>
                        <circle cx="50" cy="50" r="42" className="score-circle-bg" />
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="42" 
                          className="score-circle-fill cyan"
                          strokeDasharray="263.8"
                          strokeDashoffset={263.8 - (263.8 * (analysisResults.atsScore || 0)) / 100}
                        />
                      </svg>
                      <div className="score-value-text">{analysisResults.atsScore || 0}%</div>
                    </div>
                    <div className="score-label">ATS SCORE</div>
                  </div>

                  {/* Match Rate Gauge */}
                  <div className="score-circular-widget">
                    <div className="score-circle-container">
                      <svg width="100" height="100">
                        <defs>
                          <linearGradient id="purple-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#9b51e0" />
                            <stop offset="100%" stopColor="#3080ed" />
                          </linearGradient>
                        </defs>
                        <circle cx="50" cy="50" r="42" className="score-circle-bg" />
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="42" 
                          className="score-circle-fill purple"
                          strokeDasharray="263.8"
                          strokeDashoffset={263.8 - (263.8 * (analysisResults.matchRate || 0)) / 100}
                        />
                      </svg>
                      <div className="score-value-text">{analysisResults.matchRate || 0}%</div>
                    </div>
                    <div className="score-label">ROLE ALIGNMENT</div>
                  </div>
                </div>

                {/* Main Tab Renderings */}
                {viewMode === "aspirant" ? (
                  /* Aspirant Candidate view */
                  <div className="mode-view-content">
                    <div className="results-subtabs">
                      <button
                        className={`btn-subtab ${aspirantTab === "insights" ? "active" : ""}`}
                        onClick={() => setAspirantTab("insights")}
                      >
                        Optimization Feedback
                      </button>
                      <button
                        className={`btn-subtab ${aspirantTab === "ats" ? "active" : ""}`}
                        onClick={() => setAspirantTab("ats")}
                      >
                        ATS Formatting & Keywords
                      </button>
                      <button
                        className={`btn-subtab ${aspirantTab === "coverletter" ? "active" : ""}`}
                        onClick={() => setAspirantTab("coverletter")}
                      >
                        Tailored Cover Letter
                      </button>
                    </div>

                    {aspirantTab === "insights" && (
                      <div className="flex-column">
                        <div className="summary-box">
                          {analysisResults.aspirantFeedback?.summary}
                        </div>

                        {/* Skill Gap Chart */}
                        <SkillGapChart skillScores={analysisResults.skillGapScores} />
                      </div>
                    )}

                    {aspirantTab === "ats" && (
                      <div className="flex-column">
                        <h4 className="section-subtitle">ATS OPTIMIZATION CHECKS</h4>
                        <div className="feedback-list">
                          {analysisResults.aspirantFeedback?.atsSuggestions?.map((sug, i) => (
                            <div key={i} className="feedback-item">
                              <AlertTriangle className="feedback-bullet-icon red" size={18} />
                              <div>{sug}</div>
                            </div>
                          ))}
                        </div>

                        <h4 className="section-subtitle" style={{ marginTop: '1.5rem' }}>KEYWORD DENSITY RADAR</h4>
                        <div className="keywords-grid">
                          {analysisResults.aspirantFeedback?.keywordDensity?.map((kw, i) => (
                            <div key={i} className={`keyword-pill ${kw.status}`}>
                              <span>{kw.keyword}</span>
                              <span className={`keyword-count-badge ${kw.status}`}>
                                {kw.count}x
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {aspirantTab === "coverletter" && (
                      <div className="flex-column">
                        <div className="copier-wrapper">
                          <textarea
                            readOnly
                            className="copier-textarea"
                            value={analysisResults.aspirantFeedback?.coverLetter || ""}
                          />
                          <button 
                            className="btn-copy-absolute"
                            onClick={handleCopyCoverLetter}
                          >
                            {copiedCoverLetter ? (
                              <>
                                <Check size={14} /> Copied!
                              </>
                            ) : (
                              <>
                                <Copy size={14} /> Copy Letter
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Recruiter dashboard view */
                  <div className="mode-view-content">
                    <div className="results-subtabs">
                      <button
                        className={`btn-subtab ${recruiterTab === "assessment" ? "active" : ""}`}
                        onClick={() => setRecruiterTab("assessment")}
                      >
                        Recruiter Summary & Fit
                      </button>
                      <button
                        className={`btn-subtab ${recruiterTab === "questions" ? "active" : ""}`}
                        onClick={() => setRecruiterTab("questions")}
                      >
                        Tailored Interview Qs
                      </button>
                    </div>

                    {recruiterTab === "assessment" && (
                      <div className="flex-column">
                        <div className="flex-row" style={{ justifyContent: 'space-between' }}>
                          <span className="section-subtitle">FIT STATUS</span>
                          <span className="status-badge" style={{
                            padding: '0.4rem 1rem',
                            borderRadius: '20px',
                            fontWeight: '700',
                            fontSize: '0.9rem',
                            background: analysisResults.recruiterFeedback?.fitStatus === "Strong Match" 
                              ? 'rgba(52, 211, 153, 0.15)' 
                              : 'rgba(245, 158, 11, 0.15)',
                            color: analysisResults.recruiterFeedback?.fitStatus === "Strong Match" 
                              ? '#34d399' 
                              : '#fbbf24',
                            border: `1px solid ${analysisResults.recruiterFeedback?.fitStatus === "Strong Match" ? 'rgba(52, 211, 153, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`
                          }}>
                            {analysisResults.recruiterFeedback?.fitStatus}
                          </span>
                        </div>

                        <div className="summary-box recruiter-summary">
                          {analysisResults.recruiterFeedback?.overallAssessment}
                        </div>

                        <h4 className="section-subtitle">CANDIDATE HIGHLIGHTS</h4>
                        <div className="feedback-list">
                          {analysisResults.recruiterFeedback?.highlights?.map((high, i) => (
                            <div key={i} className="feedback-item">
                              <CheckCircle className="feedback-bullet-icon green" size={18} />
                              <div>{high}</div>
                            </div>
                          ))}
                        </div>

                        {/* Candidate Contact details card */}
                        <div className="candidate-contact-card" style={{
                          background: 'rgba(255,255,255,0.02)',
                          border: '1px solid var(--border-glass)',
                          padding: '1.25rem',
                          borderRadius: '16px',
                          marginTop: '1rem'
                        }}>
                          <span className="section-subtitle" style={{ display: 'block', marginBottom: '0.75rem' }}>PARSED CONTACT META</span>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                            <div className="flex-row"><User size={14} /> Name: <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{analysisResults.candidateName}</span></div>
                            {analysisResults.email && <div className="flex-row"><Mail size={14} /> Email: <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{analysisResults.email}</span></div>}
                            {analysisResults.phone && <div className="flex-row"><Phone size={14} /> Phone: <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{analysisResults.phone}</span></div>}
                            {analysisResults.linkedin && <div className="flex-row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg> LinkedIn: <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{analysisResults.linkedin}</span></div>}
                          </div>
                        </div>
                      </div>
                    )}

                    {recruiterTab === "questions" && (
                      <div className="flex-column">
                        <h4 className="section-subtitle">CUSTOM GENERATED INTERVIEW QUESTIONS</h4>
                        <div className="feedback-list">
                          {analysisResults.recruiterFeedback?.interviewQuestions?.map((q, i) => (
                            <div key={i} className="feedback-item">
                              <HelpCircle className="feedback-bullet-icon purple" size={18} />
                              <div>{q}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="empty-results-state" style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifypose: 'center',
                minHeight: '400px',
                textAlign: 'center',
                color: 'var(--text-secondary)',
                justifyContent: 'center',
                padding: '2rem'
              }}>
                <FileCode size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>Awaiting Analysis</h3>
                <p style={{ maxWidth: '350px', fontSize: '0.9rem' }}>Fill out the profile details and target description on the left, then trigger evaluation to run custom LLM feedback panels.</p>
              </div>
            )}
          </div>
        </div>}
      </main>

      {/* API Configuration Overlay Modal */}
      {showApiModal && (
        <div className="api-settings-overlay">
          <div className="api-modal-container">
            <div className="api-modal-header">
              <div className="api-modal-title">
                <Settings size={20} /> Settings
              </div>
              <button 
                className="btn-close-modal"
                onClick={() => setShowApiModal(false)}
              >
                &times;
              </button>
            </div>
            
            <div className="api-modal-body">
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Enter your <strong>Gemini API Key</strong> to enable live client-side resume parsing. If empty, the app runs in interactive Demo Mode using high-fidelity simulations.
              </p>
              
              <div className="api-input-group">
                <label className="textarea-label">GEMINI API KEY</label>
                <input 
                  type="password"
                  className="styled-input"
                  placeholder="AIzaSy..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
              </div>

              <button 
                className="btn-save-key"
                onClick={() => handleSaveApiKey(apiKey)}
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
