export const mockScenarios = [
  {
    id: "software-engineer",
    title: "Software Engineer (Full Stack)",
    candidateName: "Alex Rivera",
    email: "alex.rivera@devmail.io",
    phone: "+1 (555) 019-2834",
    linkedin: "linkedin.com/in/alexrivera-dev",
    resumeText: `ALEX RIVERA
Full Stack Engineer | alex.rivera@devmail.io | +1 (555) 019-2834 | San Francisco, CA

SUMMARY
Highly analytical Software Engineer with 4+ years of experience designing, building, and deploying scalable full-stack web applications. Expert in React, Node.js, TypeScript, and AWS.

EXPERIENCE
Frontend Architect - TechSphere Solutions (2024 - Present)
- Refactored legacy UI codebase to React 18, improving initial render speed by 42%.
- Designed and built reusable dashboard component library used by 5 developer teams.
- Implemented state management using Redux Toolkit, reducing API overhead by 30%.

Software Engineer - DevCraft Studio (2022 - 2024)
- Developed and maintained critical Node.js REST APIs serving 150k+ active daily users.
- Dockerized microservices and automated CI/CD pipelines via GitHub Actions.
- Optimized database queries in PostgreSQL, reducing average request latency from 250ms to 85ms.

EDUCATION
B.S. in Computer Science - University of California, Berkeley (2018 - 2022)

TECHNICAL SKILLS
Languages: JavaScript, TypeScript, Python, HTML/CSS, SQL
Frameworks/Libraries: React, Node.js, Express, Next.js, Redux Toolkit
Databases & Cloud: PostgreSQL, MongoDB, Redis, AWS (S3, EC2, Lambda), Docker`,
    jobDescription: `Position: Senior Full Stack Engineer (React & Node.js Focus)

Role Overview:
We are looking for a Senior Full Stack Engineer to lead the development of our analytics dashboard. You will design responsive UIs using React, build scalable backend services with Node.js/Express, and coordinate database design and cloud infrastructure on AWS.

Requirements:
- 5+ years of software engineering experience.
- Strong proficiency in TypeScript, React, and Node.js.
- Solid experience with Relational Databases (PostgreSQL) and caching layers (Redis).
- Hands-on experience with Docker and Kubernetes for containerization.
- AWS cloud architecture experience (S3, EC2, Lambda, ECS).
- Experience setting up automated CI/CD pipelines.
- Knowledge of system architecture, performance optimization, and web security.`,
    evaluation: {
      candidateName: "Alex Rivera",
      email: "alex.rivera@devmail.io",
      phone: "+1 (555) 019-2834",
      linkedin: "linkedin.com/in/alexrivera-dev",
      skillsMatched: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker", "Redux Toolkit", "SQL", "JavaScript"],
      skillsMissing: ["Kubernetes", "Redis", "Owasp Web Security", "System Architecture Design"],
      skillGapScores: {
        "React/Frontend": { target: 9, current: 8.5 },
        "Node.js/Backend": { target: 9, current: 8.0 },
        "TypeScript": { target: 8.5, current: 8.0 },
        "Cloud (AWS)": { target: 8.0, current: 7.0 },
        "Database (Postgres)": { target: 8.0, current: 7.5 },
        "Containerization": { target: 8.0, current: 7.0 },
        "Redis/Caching": { target: 7.0, current: 3.0 },
        "System Design": { target: 8.5, current: 6.0 }
      },
      atsScore: 82,
      matchRate: 85,
      aspirantFeedback: {
        summary: "Excellent application with deep core alignment on React, Node.js, and AWS. However, your experience levels fall slightly short of the 4+ years requirement for senior titles, and you have key skill gaps in Redis caching and container orchestration (Kubernetes) that could affect automated filtering.",
        atsSuggestions: [
          "Incorporate 'Redis' and 'Kubernetes' explicitly under your tech stack or mention academic/side projects using them.",
          "Add quantitative metrics detailing database clustering or performance optimization to bypass senior-level filters.",
          "Restructure experience bullets to lead with more system architecture terms (e.g. 'Led system architecture redesign of frontend state management...')."
        ],
        coverLetter: `Dear Hiring Manager,

I am writing to express my enthusiastic interest in the Senior Full Stack Engineer position at your company. With over 4 years of hands-on experience designing high-performance React architectures and scaling Node.js microservices at TechSphere Solutions, I am confident in my ability to immediately add value to your engineering team.

In my previous roles, I successfully refactored complex client interfaces resulting in a 42% page speed improvement and designed Node.js API services handling 150k+ daily active users. Furthermore, my strong background in Docker, CI/CD automation, and PostgreSQL query tuning aligns perfectly with your requirements for cloud infrastructure and reliable web deployments.

I look forward to discussing how my engineering background and passion for scalable web systems can help drive your engineering goals.

Sincerely,
Alex Rivera`,
        keywordDensity: [
          { keyword: "React", count: 3, status: "good" },
          { keyword: "Node.js", count: 2, status: "good" },
          { keyword: "AWS", count: 2, status: "good" },
          { keyword: "Docker", count: 2, status: "good" },
          { keyword: "Redis", count: 0, status: "missing" },
          { keyword: "Kubernetes", count: 0, status: "missing" }
        ]
      },
      recruiterFeedback: {
        fitStatus: "Strong Match",
        overallAssessment: "Alex is a strong candidate with a solid technical baseline in the primary stack (React + Node.js). While missing Kubernetes and Redis experience, they demonstrate clear architectural capabilities, having engineered custom reusable libraries and optimized complex databases. Highly worth interviewing.",
        interviewQuestions: [
          "Can you explain your refactoring strategy to React 18 at TechSphere Solutions? What challenges did you encounter regarding state management?",
          "How did you go about diagnosing and reducing PostgreSQL average latency from 250ms to 85ms?",
          "While you have strong Docker experience, our stack relies heavily on Kubernetes. Have you worked with container orchestration, or how would you approach learning it?"
        ],
        highlights: [
          "Berkeley B.S. Computer Science graduate.",
          "Reduced SQL latency by ~65% in production environment.",
          "Spearheaded enterprise-level React refactoring."
        ]
      }
    }
  },
  {
    id: "data-scientist",
    title: "AI / ML Engineer",
    candidateName: "Sophia Zhang",
    email: "sophia.zhang@ai-mail.net",
    phone: "+1 (555) 038-1928",
    linkedin: "linkedin.com/in/sophiazhang-ml",
    resumeText: `SOPHIA ZHANG
Machine Learning Engineer | sophia.zhang@ai-mail.net | +1 (555) 038-1928 | Boston, MA

SUMMARY
Expert ML Engineer specialized in natural language processing (NLP), Large Language Models (LLMs), and PyTorch. Proven track record of deploying generative AI models to production.

EXPERIENCE
Lead ML Engineer - NeuralFlow AI (2023 - Present)
- Fine-tuned open-source LLMs (Llama-3, Mistral) for domain-specific contract analysis, reducing accuracy errors by 22%.
- Built high-throughput embedding search engine using Qdrant and FastAPI, supporting 10M+ documents.
- Designed RLHF (Reinforcement Learning from Human Feedback) training workflows for internal chatbot alignment.

Data Scientist - Insights Lab (2021 - 2023)
- Engineered forecasting models using XGBoost and LightGBM, saving clients over $1.2M annually in resource allocation.
- Managed end-to-end data pipeline ETLs using Apache Spark and Snowflake.
- Deployed real-time predictive APIs using Flask and Kubernetes (EKS).

EDUCATION
M.S. in Data Science - Massachusetts Institute of Technology (2019 - 2021)
B.S. in Applied Mathematics - Columbia University (2015 - 2019)

TECHNICAL SKILLS
Frameworks: PyTorch, TensorFlow, Hugging Face, LangChain, FastAPI, Pandas, NumPy
ML/AI: LLM Fine-Tuning, PEFT/LoRA, RAG, Object Detection, Time-Series Forecasting
Tools: Docker, Kubernetes, AWS, Git, Qdrant, Snowflake, MLflow`,
    jobDescription: `Position: Senior Generative AI & LLM Engineer

Role Overview:
We are seeking an experienced ML Engineer to lead our Generative AI initiatives. You will design RAG (Retrieval-Augmented Generation) architectures, fine-tune open-source models, deploy high-performance embeddings pipelines, and evaluate safety and alignment profiles using advanced LLM evaluation tools.

Requirements:
- Strong educational background in CS, Statistics, or Math.
- 3+ years experience building and deploying generative AI and LLM solutions.
- Expertise with Hugging Face Transformers, PyTorch, and vector databases.
- Practical experience with parameter-efficient fine-tuning (PEFT/LoRA) and prompt engineering.
- Solid understanding of MLOps, MLflow, and Kubernetes deployments.
- Outstanding communication and collaboration skills.`,
    evaluation: {
      candidateName: "Sophia Zhang",
      email: "sophia.zhang@ai-mail.net",
      phone: "+1 (555) 038-1928",
      linkedin: "linkedin.com/in/sophiazhang-ml",
      skillsMatched: ["LLM Fine-Tuning", "PEFT/LoRA", "Hugging Face", "PyTorch", "FastAPI", "Vector Databases", "RAG", "Kubernetes", "MLflow", "Docker", "Python"],
      skillsMissing: ["LLM Safety & Alignment Evaluation", "Prompt Engineering Frameworks (LangSmith)"],
      skillGapScores: {
        "LLM Fine-tuning/PEFT": { target: 9.5, current: 9.8 },
        "RAG & Vector Search": { target: 9.0, current: 9.2 },
        "PyTorch/Deep Learning": { target: 8.5, current: 9.0 },
        "MLOps & MLflow": { target: 8.0, current: 8.0 },
        "Kubernetes & Deployment": { target: 8.0, current: 7.5 },
        "Safety & Evaluation": { target: 8.5, current: 5.5 },
        "Prompt Engineering": { target: 8.0, current: 7.0 }
      },
      atsScore: 94,
      matchRate: 92,
      aspirantFeedback: {
        summary: "Exceptional candidate profile showing near-perfect alignment with GenAI requirements. Your practical experience with PEFT/LoRA fine-tuning and Qdrant vector database is a major highlight. Only minor gaps exist in LLM safety evaluation methodologies.",
        atsSuggestions: [
          "Explicitly include 'Prompt Engineering' as a standalone keyword in your technical skills block.",
          "Mention any experience with LLM guardrails (e.g., Llama Guard, NeMo Guardrails) or evaluation libraries (Ragas, TruLens).",
          "Ensure your M.S. degree from MIT is emphasized at the top of the resume layout since academic credentials are highly weighted for this role."
        ],
        coverLetter: `Dear Hiring Committee,

I am writing to express my keen interest in the Senior Generative AI & LLM Engineer role. With an M.S. in Data Science from MIT and extensive experience fine-tuning LLMs and developing advanced RAG pipelines at NeuralFlow AI, I am eager to apply my expertise to your machine learning initiatives.

During my time at NeuralFlow AI, I directed the fine-tuning of open-source LLMs (Llama-3 & Mistral) using PEFT/LoRA techniques and developed a highly scalable Qdrant vector search infrastructure processing over 10M documents. My background spans the complete lifecycle of ML development—from training and alignment to containerized deployment on Kubernetes.

I am highly excited by your company's generative AI vision and would welcome the opportunity to discuss how my skill set aligns with your roadmap.

Warm regards,
Sophia Zhang`,
        keywordDensity: [
          { keyword: "LLM", count: 4, status: "good" },
          { keyword: "Fine-tuning", count: 2, status: "good" },
          { keyword: "RAG", count: 2, status: "good" },
          { keyword: "Hugging Face", count: 1, status: "good" },
          { keyword: "Safety", count: 0, status: "missing" },
          { keyword: "Prompt Engineering", count: 1, status: "good" }
        ]
      },
      recruiterFeedback: {
        fitStatus: "Strong Match",
        overallAssessment: "Sophia is an stellar candidate. Possesses exact experience in fine-tuning, embeddings, vector databases, and MLOps. Highly qualified academically (MIT Masters, Columbia Applied Math). Strong communication capabilities shown through clear achievements. Recommend scheduling immediate technical screen.",
        interviewQuestions: [
          "Can you walk us through your fine-tuning workflow for Llama-3 at NeuralFlow AI? How did you construct validation datasets and prevent catastrophic forgetting?",
          "How did you address latency and scalability when indexing and querying 10M+ documents in Qdrant?",
          "How do you evaluate generative model safety and hallucinations in production workloads?"
        ],
        highlights: [
          "MIT Data Science Master's degree.",
          "Direct experience with PEFT/LoRA and vector indexing at scale.",
          "Strong containerization and cloud orchestration skill set."
        ]
      }
    }
  }
];
