/**
 * Gemini-powered CV Generator
 * Generates a complete, FAANG-standard CV from user-provided details.
 */

export async function generateCVWithGemini(apiKey, userDetails, companyStyle, targetRole) {
  if (!apiKey) throw new Error("Gemini API Key is required for live CV generation.");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const companyGuides = {
    Google: "Google CVs are clean and data-driven. Each bullet starts with a strong action verb, quantifies impact (e.g. 'Reduced latency by 40%'), and follows the STAR format. They are typically 1-2 pages, single column, avoid paragraphs in experience, and emphasis is placed on scale, systems, algorithms, and measurable achievements. No objective statement — start with an impactful Summary.",
    Meta: "Meta (Facebook) CVs are aggressive and results-oriented. Bullets start with past-tense action verbs. Every point shows scale of impact (billions of users, petabyte-scale systems). Strong emphasis on cross-functional collaboration and shipping to production. Structure: Summary, Experience, Projects, Education, Skills. Avoid over-explaining — use tight, punchy bullet points.",
    NVIDIA: "NVIDIA CVs are deeply technical. They highlight GPU computing, CUDA, deep learning, hardware/software co-design, and HPC. Technical skills section is front-loaded. Publications, patents, and research experience are highlighted. Bullets show engineering depth ('Optimized CUDA kernels achieving 2.3x speedup on A100 GPUs'). Structure: Summary, Core Competencies, Experience, Publications, Education.",
    Apple: "Apple CVs are polished and minimalist, reflecting the brand. Use of clean structured sections. Experience section focuses on end-user impact, design elegance, system reliability, and cross-functional product work. Technical precision is expected. Highlight collaboration with design, hardware, and software teams. No excessive jargon — professional yet accessible.",
    Amazon: "Amazon CVs are leadership principle-driven. Every bullet should implicitly reflect Amazon's Leadership Principles (Customer Obsession, Ownership, Bias for Action, etc.). Bullets use a CAR format (Challenge → Action → Result). Strong emphasis on owning delivery end-to-end, working in ambiguous environments, and delivering at scale. Quantify business impact heavily.",
    Microsoft: "Microsoft CVs are collaborative and innovation-focused. Bullets reference cross-team work, cloud platforms (Azure), accessibility, and growth mindset. Show technical depth but also business acumen. Diversity of impact: from developer tools to enterprise platforms. Use action verbs like 'Architected', 'Championed', 'Drove'. Education and certifications are commonly highlighted.",
    Netflix: "Netflix CVs demonstrate senior-level ownership and innovation. Engineers are expected to show high autonomy, strong judgment, and ability to have broad company impact. Bullets showcase defining technical decisions, setting technical direction, and influencing engineering culture. Prioritize 'Freedom and Responsibility' culture alignment.",
  };

  const styleGuide = companyGuides[companyStyle] || companyGuides["Google"];

  const systemInstruction = `You are an expert AI CV writer with deep knowledge of how top tech companies (Google, Meta, NVIDIA, Apple, Amazon, Microsoft, Netflix) structure their resumes. 
Your task is to write a complete, ready-to-present professional CV in strict JSON format. The CV should meet the highest standards of the selected company style. Do NOT wrap output in markdown code blocks — return ONLY raw JSON.`;

  const userPrompt = `
Generate a high-quality, FAANG-standard CV for the following candidate using the ${companyStyle} style guide.

=== COMPANY STYLE GUIDE ===
${styleGuide}

=== CANDIDATE DETAILS ===
Full Name: ${userDetails.fullName}
Email: ${userDetails.email}
Phone: ${userDetails.phone}
Location: ${userDetails.location}
LinkedIn: ${userDetails.linkedin || "Not provided"}
GitHub/Portfolio: ${userDetails.github || "Not provided"}
Target Role: ${targetRole}
Years of Experience: ${userDetails.yearsOfExperience}
Education: ${userDetails.education}
Skills & Technologies: ${userDetails.skills}
Work Experience Summary: ${userDetails.workExperience}
Key Projects: ${userDetails.projects || "Not provided"}
Notable Achievements & Metrics: ${userDetails.achievements || "Not provided"}
Certifications or Publications: ${userDetails.certifications || "None"}

=== REQUIRED JSON OUTPUT FORMAT ===
{
  "candidateName": "String",
  "email": "String",
  "phone": "String",
  "location": "String",
  "linkedin": "String",
  "github": "String",
  "companyStyle": "${companyStyle}",
  "targetRole": "String",
  "summary": "String (2-3 sentences of a sharp, impactful professional summary tailored to the target role and company style)",
  "experience": [
    {
      "title": "Job Title",
      "company": "Company Name",
      "duration": "Month Year – Month Year",
      "location": "City, State or Remote",
      "bullets": [
        "Strong action-verb led bullet point with quantified impact.",
        "Another bullet showing technical depth or cross-functional leadership."
      ]
    }
  ],
  "education": [
    {
      "degree": "Degree Title",
      "institution": "University Name",
      "duration": "Year – Year",
      "details": "Optional GPA, honors, relevant coursework"
    }
  ],
  "skills": {
    "Languages": ["List of programming languages"],
    "Frameworks & Libraries": ["List of relevant frameworks"],
    "Cloud & Infrastructure": ["Relevant cloud/infra tools"],
    "Tools & Platforms": ["Other key tools"]
  },
  "projects": [
    {
      "name": "Project Name",
      "description": "2-sentence description with impact and tech stack."
    }
  ],
  "certifications": ["List of certs or publications if any"],
  "styleTips": [
    "One actionable tip for this candidate to improve their CV for ${companyStyle}",
    "Another tip specific to the target role and company hiring bar."
  ]
}
`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: userPrompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.4 },
      systemInstruction: { parts: [{ text: systemInstruction }] }
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || `Gemini API returned status ${response.status}`);
  }

  const result = await response.json();
  const textContent = result?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!textContent) throw new Error("Empty response from Gemini.");

  try {
    return JSON.parse(textContent);
  } catch {
    throw new Error("Received a malformed JSON response from Gemini. Please try again.");
  }
}
