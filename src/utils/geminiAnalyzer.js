/**
 * Utility to communicate with Gemini API client-side for Resume Analysis
 */

export async function analyzeResumeWithGemini(apiKey, resumeText, jobDescription) {
  if (!apiKey) {
    throw new Error("Gemini API Key is required.");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const systemInstruction = `You are an expert AI Resume Analyzer specialized in Applicant Tracking Systems (ATS) and tech recruitment.
Your task is to analyze the provided resume text against the job description text and return a highly detailed, accurate JSON evaluation.
The output MUST be valid JSON adhering strictly to the JSON schema defined below. Do not wrap in markdown tags like \`\`\`json. Return ONLY the raw JSON string.`;

  const userPrompt = `
Analyze the following candidate resume and job description. Provide tailored feedback, score match rates, perform skill gap analysis, and generate a customized cover letter.

=== CANDIDATE RESUME ===
${resumeText}

=== JOB DESCRIPTION ===
${jobDescription}

=== REQUIRED JSON OUTPUT FORMAT ===
{
  "candidateName": "String (Extracted candidate name)",
  "email": "String (Extracted email)",
  "phone": "String (Extracted phone)",
  "linkedin": "String (Extracted LinkedIn profile url or empty)",
  "skillsMatched": ["Array of skills present in both resume and job description requirements"],
  "skillsMissing": ["Array of key skills/technologies mentioned in the job description but missing or weak in the resume"],
  "skillGapScores": {
    "Skill Category Name (e.g. React/Frontend, MLOps, AWS)": {
      "target": 10.0 (Target level requested by job, scale 1-10),
      "current": 8.0 (Candidate current level estimated, scale 1-10)
    }
  },
  "atsScore": 85 (ATS compatibility score out of 100, integer),
  "matchRate": 80 (Job description match percentage, integer),
  "aspirantFeedback": {
    "summary": "String (Detailed summary of alignment, advice for improvement)",
    "atsSuggestions": ["Array of specific ATS compliance changes, keyword optimization suggestions, format fixes"],
    "coverLetter": "String (A high-quality, professional, tailored cover letter based on the match)",
    "keywordDensity": [
      {
        "keyword": "String (The keyword/skill)",
        "count": 3 (Number of occurrences in the resume),
        "status": "good" | "missing" | "overused"
      }
    ]
  },
  "recruiterFeedback": {
    "fitStatus": "Strong Match" | "Partial Match" | "Unsuitable",
    "overallAssessment": "String (Short summary for the recruiter on why/why not to hire, strengths, and weaknesses)",
    "interviewQuestions": ["Array of 3-4 customized, highly target behavioral or technical interview questions for this candidate"],
    "highlights": ["Array of 3 bullet points outlining the candidate's biggest achievements or selling points"]
  }
}
`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: userPrompt }
          ]
        }
      ],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2
      },
      systemInstruction: {
        parts: [
          { text: systemInstruction }
        ]
      }
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || `Gemini API returned status ${response.status}`);
  }

  const result = await response.json();
  const textContent = result?.candidates?.[0]?.content?.parts?.[0]?.text;
  
  if (!textContent) {
    throw new Error("Empty response received from Gemini.");
  }

  try {
    return JSON.parse(textContent);
  } catch (parseError) {
    console.error("Failed to parse JSON response from Gemini:", textContent);
    throw new Error("Received response from Gemini, but it was not in the correct JSON format.");
  }
}
