import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { INITIAL_MOCK_ISSUES } from "./src/data/mockIssues";

dotenv.config();

const DATA_FILE = path.join(process.cwd(), "src", "data", "issues.json");
const SOCIAL_FEED_FILE = path.join(process.cwd(), "src", "data", "social_feed.json");

function readIssues(): any[] {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
      fs.writeFileSync(DATA_FILE, JSON.stringify(INITIAL_MOCK_ISSUES, null, 2), "utf8");
      return INITIAL_MOCK_ISSUES;
    }
    const data = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading issues file database:", err);
    return INITIAL_MOCK_ISSUES;
  }
}

function writeIssues(issues: any[]) {
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(issues, null, 2), "utf8");
  } catch (err) {
    console.error("Error writing issues file database:", err);
  }
}

function readSocialFeed(): any[] {
  try {
    if (!fs.existsSync(SOCIAL_FEED_FILE)) {
      fs.mkdirSync(path.dirname(SOCIAL_FEED_FILE), { recursive: true });
      fs.writeFileSync(SOCIAL_FEED_FILE, JSON.stringify([], null, 2), "utf8");
      return [];
    }
    const data = fs.readFileSync(SOCIAL_FEED_FILE, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading social feed file:", err);
    return [];
  }
}

function writeSocialFeed(posts: any[]) {
  try {
    fs.mkdirSync(path.dirname(SOCIAL_FEED_FILE), { recursive: true });
    fs.writeFileSync(SOCIAL_FEED_FILE, JSON.stringify(posts, null, 2), "utf8");
  } catch (err) {
    console.error("Error writing social feed file:", err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini API Client
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey || "MOCK_KEY",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Local helper: Triage Fallback Maker
  function getFallbackTriage(title: string, desc: string) {
    const textContent = `${title} ${desc}`.toLowerCase();
    
    let category = "Roads & Sidewalks";
    let tags = ["Infrastructure", "Public Safety", "Pavement"];
    let urgency = "Medium";
    let estimatedImpact = 25;
    let actionPlan = [
      "Queue reported coordinates into regional inspector database.",
      "Conduct visual damage scaling and physical safety staging.",
      "Dispatch repair operations crew during low-traffic periods.",
      "Complete resurfacing and sign off completion logs."
    ];
    let summary = "The issue has been logged in the neighborhood register. Visual inspection teams will evaluate safety barriers within 48 hours.";

    if (textContent.includes("water") || textContent.includes("leak") || textContent.includes("pipe") || textContent.includes("hydrant") || textContent.includes("drain")) {
      category = "Utilities & Water";
      tags = ["Utility", "Water Conservation", "Plumbing"];
      urgency = "High";
      estimatedImpact = 65;
      actionPlan = [
        "Isolate nearest water main junction to reduce active pressure leak.",
        "Excavate soil structure around leak point and weld structural sleeves.",
        "Flush regional water system to verify safety and residual pressure.",
        "Restore surface materials and verify clean drinking supply standards."
      ];
      summary = "Water services dispatch has been notified of the pressure variance. A utility engineer is scheduled to locate and clamp the leakage site.";
    } else if (textContent.includes("light") || textContent.includes("dark") || textContent.includes("bulb") || textContent.includes("lamp") || textContent.includes("electricity")) {
      category = "Lighting & Electricity";
      tags = ["Electrical", "Streetlighting", "Night Safety"];
      urgency = "Medium";
      estimatedImpact = 40;
      actionPlan = [
        "Isolate electrical circuit loop for Elm/Oakwood junction feed.",
        "Replace expired LED luminaire and verify photocell light triggers.",
        "Examine surrounding underground line voltage integrity.",
        "Log completion into active public safety inventory databases."
      ];
      summary = "A lighting work order has been generated. Service crews will replace the luminaire to restore full illumination and safety.";
    } else if (textContent.includes("garbage") || textContent.includes("trash") || textContent.includes("waste") || textContent.includes("bin") || textContent.includes("dump") || textContent.includes("smell")) {
      category = "Waste & Environment";
      tags = ["Waste Management", "Sanitation", "Environmental"];
      urgency = "Low";
      estimatedImpact = 15;
      actionPlan = [
        "Notify waste management logistics center of missed collection point.",
        "Dispatch secondary municipal refuse collection truck.",
        "Sanitize site perimeter and reinstall wildlife-resistant bin lids.",
        "Educate local business partners on clean bin protocol standards."
      ];
      summary = "Refuse sanitation operations have queued a cleanup crew for this coordinate. Bins will be sanitized and secured to ensure community health.";
    } else if (textContent.includes("park") || textContent.includes("bench") || textContent.includes("playground") || textContent.includes("tree") || textContent.includes("swing")) {
      category = "Public Facilities";
      tags = ["Parks & Rec", "Shared Spaces", "Asset Repair"];
      urgency = "Low";
      estimatedImpact = 30;
      actionPlan = [
        "Inspect playground or park structures to confirm structural safety risks.",
        "Secure the damaged zone with temporary safety safety cordons.",
        "Source matching wood/metal components from central warehouse inventories.",
        "Install and inspect replacements to verify recreational safety compliance."
      ];
      summary = "Parks and Recreation maintenance has logged the shared space damage. Repairs are being scheduled to maintain a safe, active environment.";
    }

    if (textContent.includes("dangerous") || textContent.includes("emergency") || textContent.includes("accident") || textContent.includes("flood") || textContent.includes("hazard")) {
      urgency = "Critical";
      estimatedImpact = 85;
    } else if (textContent.includes("broken") || textContent.includes("huge") || textContent.includes("severe") || textContent.includes("blocked")) {
      urgency = "High";
      estimatedImpact = 60;
    }

    return {
      category,
      urgency,
      confidence: 0.92,
      estimatedImpact,
      tags,
      actionPlan,
      summary
    };
  }

  // Local helper: Insights Fallback Maker
  function getFallbackInsights() {
    return {
      trends: [
        {
          title: "Infrastructure Stress in Sector 4",
          description: "A concentration of pavement cracks and water leaks in Sector 4 indicates aging sub-surfaces experiencing ground movement and temperature fluctuations.",
          riskLevel: "High"
        },
        {
          title: "Public Corridors Dark Zone Trend",
          description: "Co-occurring streetlighting issues on adjacent blocks are forming pedestrian safety blind spots, increasing localized night transit risk profiles.",
          riskLevel: "Medium"
        },
        {
          title: "Waste Sorting Overflow Pattern",
          description: "High volume of litter reports around the recreational lake over weekends indicates public bin capacity thresholds are being exceeded.",
          riskLevel: "Low"
        }
      ],
      hotspots: [
        {
          region: "Oakwood Sector 4 Main Roadways",
          riskType: "Accelerated asphalt pitting and vehicle tire damage hotspots",
          likelihood: 0.88
        },
        {
          region: "Elm-Oakwood Pedestrian Crossing",
          riskType: "Complete lighting loop burnout and darkness hazards",
          likelihood: 0.72
        }
      ],
      budgetSavings: "$9,200 saved in emergency infrastructure repair costs by performing predictive, preemptive maintenance on identified hotspots.",
      recommendations: [
        "Schedule preventative asphalt microsurfacing in Sector 4 before next month's heavy precipitation cycle.",
        "Optimize waste collection schedules, adding a targeted Sunday afternoon bin clearing shift near recreational water parks.",
        "Initiate a diagnostic review of Elm-Oakwood's sub-panel wiring to resolve recurrent phase load imbalances rather than changing bulbs."
      ]
    };
  }

  // Helper to generate professional, firm escalation posts via Gemini or custom high-fidelity templates
  async function generateAIEscalationCallout(issue: any, stage: string): Promise<string> {
    const officer = issue.escalation?.responsibleOfficer || "Department Lead";
    const handle = issue.escalation?.officerHandle || "@MunicipalCorp";
    const hoursOverdue = issue.escalation ? Math.max(0, (Date.now() - new Date(issue.escalation.deadlineAt).getTime()) / (1000 * 60 * 60)).toFixed(1) : "24.5";
    const validationsCount = issue.validations?.length || 0;
    const impactScore = issue.aiAnalysis?.estimatedImpact || 35;

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY" || process.env.GEMINI_API_KEY === "MOCK_KEY") {
      if (stage === "Warning Sent") {
        return `⚠️ PRE-ESCALATION WARNING: "${issue.title}" remains unresolved. Private notification dispatched to ${officer} (${handle}). Immediate action required to avoid public escalation. SLA is ${issue.escalation?.slaHours}h. ID: #${issue.id}`;
      } else {
        return `🚨 ADMINISTRATIVE BREACH REPORT\n\nREF: #${issue.id}\nHAZARD: "${issue.title}"\nDEPARTMENT: ${issue.category}\nLEAD OFFICER: ${officer} (${handle})\n\nBREACH AUDIT:\nThis hazard remains active and unmitigated after ${hoursOverdue} hours of SLA violation. It has been validated by ${validationsCount} citizens and poses an estimated ${impactScore}% community impact risk.\n\nSTATUS: Unresolved / Publicly Broadcasted for Civic Accountability.\n\n#UrbanAccountability #CityCompliance`;
      }
    }

    try {
      let prompt = '';
      if (stage === "Warning Sent") {
        prompt = `You are a Smart City Public Accountability AI. Draft an urgent, professional, but firm pre-escalation warning notification (X/Twitter post format, max 240 characters) notifying that an issue is approaching breach.
        Details:
        - Title: "${issue.title}"
        - Responsible Officer: "${officer}" (${handle})
        - SLA Limit: ${issue.escalation?.slaHours} hours
        No markdown, just plain text. Keep it under 240 characters.`;
      } else {
        prompt = `You are a Smart City Public Accountability Auditor. Create a formal, metrics-focused, data-driven Public Accountability & SLA Breach Report for an unresolved community hazard that has officially breached its Service Level Agreement (SLA).
        
        Details of the hazard:
        - Issue ID: "${issue.id}"
        - Title: "${issue.title}"
        - Description: "${issue.description}"
        - Category: "${issue.category}"
        - Urgency: "${issue.urgency}"
        - Hours Overdue: ${hoursOverdue} hours past the SLA limit
        - SLA Limit: ${issue.escalation?.slaHours} hours
        - Validations: ${validationsCount} verified citizen reports
        - Community Impact Score: ${impactScore}% of local population affected
        - Responsible Officer: "${officer}" (${handle})
        - Current Status: "${issue.status}"
        
        Formatting:
        The report should be a structured, comprehensive document. Use clear, hard-hitting headers. Include specific sections like:
        1. 🚨 ADMINISTRATIVE BREACH INDICTMENT (Reference ID)
        2. 📊 RESIDENT FOOTPRINT & VALIDATIONS (Include metrics like estimated impact percent and citizen signature count)
        3. 🔍 MUNICIPAL TIMELINE (Highlight the hours overdue past the SLA limit)
        4. 💼 RESPONSIBLE OFFICIAL (Name and social media handle)
        5. ✊ CITIZEN COALITION ACCOUNTABILITY NOTICE (A concluding statement demanding immediate action)
        
        Tone: Firm, authoritative, analytical, civic-minded, absolutely fact-based. Maintain extreme precision and high standards of urban operations audit. Ensure there is no fluff, just raw operational accountability data. Keep it around 400-600 characters so it fits as a dense, polished public posting. Do not use markdown tags like ** or # for markdown headers, just plain text headers, uppercase labels, and spacing/line breaks.`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt
      });

      return response.text?.trim() || `🚨 SLA BREACH: "${issue.title}" remains unresolved after ${issue.escalation?.slaHours}h. Immediate attention required by ${officer} (${handle}). #CitySafety ID: #${issue.id}`;
    } catch (error) {
      console.error("Error generating AI escalation draft:", error);
      return `🚨 SLA OVERDUE: "${issue.title}" has breached the SLA window by ${hoursOverdue} hours. No resolution provided by ${officer} (${handle}). CC: @MunicipalCorp #CitySafety ID: #${issue.id}`;
    }
  }

  // --- DATABASE API ROUTES ---

  // Get all issues from persistent store
  app.get("/api/issues", (req, res) => {
    res.json(readIssues());
  });

  // Create a new issue with auto AI triage & SLA calculation
  app.post("/api/issues", async (req, res) => {
    try {
      const { title, description, category, urgency, latitude, longitude, reportedBy, imageUrl } = req.body;
      
      let aiAnalysis: any;
      if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY" || process.env.GEMINI_API_KEY === "MOCK_KEY") {
        aiAnalysis = getFallbackTriage(title, description);
      } else {
        try {
          const prompt = `You are an expert Smart City Municipal Infrastructure AI. Analyze the following citizen-reported community issue and provide automated triage:
          Title: "${title || 'Untitled Issue'}"
          Description: "${description || 'No description provided'}"
          
          Classify the category into one of these exact values: "Roads & Sidewalks", "Utilities & Water", "Waste & Environment", "Lighting & Electricity", "Public Facilities", "Other".
          Determine urgency from: "Low", "Medium", "High", "Critical".
          Provide a confidence decimal score between 0.0 and 1.0.
          Provide an estimated community impact score between 1 and 100 representing the scope of citizens affected.
          Include 3-4 specific urban planning tags (e.g. "Pavement", "Water Quality", "Waste", "Safety").
          Include 3-4 steps in the resolution actionPlan.
          Include a comforting 2-sentence public announcement summary.
    
          Return the analysis in JSON format conforming exactly to the responseSchema.`;
          
          const contents: any[] = [prompt];
          if (imageUrl && imageUrl.startsWith("data:")) {
            const commaIndex = imageUrl.indexOf(",");
            if (commaIndex !== -1) {
              const mimeType = imageUrl.substring(5, imageUrl.indexOf(";"));
              const base64Data = imageUrl.substring(commaIndex + 1);
              contents.push({
                inlineData: { mimeType, data: base64Data }
              });
            }
          }
          
          const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: contents,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  urgency: { type: Type.STRING },
                  confidence: { type: Type.NUMBER },
                  estimatedImpact: { type: Type.INTEGER },
                  tags: { type: Type.ARRAY, items: { type: Type.STRING } },
                  actionPlan: { type: Type.ARRAY, items: { type: Type.STRING } },
                  summary: { type: Type.STRING }
                },
                required: ["category", "urgency", "confidence", "estimatedImpact", "tags", "actionPlan", "summary"]
              }
            }
          });
          
          aiAnalysis = JSON.parse(response.text || "{}");
        } catch (error) {
          console.error("AI Triage failed during issue creation:", error);
          aiAnalysis = getFallbackTriage(title, description);
        }
      }
      
      const finalCategory = aiAnalysis.category || category || "Other";
      const finalUrgency = aiAnalysis.urgency || urgency || "Medium";
      
      const slaHours = finalUrgency === "Critical" ? 24 : finalUrgency === "High" ? 72 : finalUrgency === "Medium" ? 168 : 336;
      const deadline = new Date();
      deadline.setHours(deadline.getHours() + slaHours);
      
      const officers = {
        "Roads & Sidewalks": { name: "Officer Rajeev Mehta (Ward 4 Roads Lead)", handle: "@RajMehtaWard4" },
        "Utilities & Water": { name: "Commissioner Ananya Shinde (Water Supply Division)", handle: "@AShindeWaterBMC" },
        "Lighting & Electricity": { name: "Superintendent Sandeep Patil (Electrical Grid Operations)", handle: "@SPatilElectric" },
        "Waste & Environment": { name: "Chief Inspector Meera Deshmukh (Solid Waste Management)", handle: "@MDeshmukhSWM" },
        "Public Facilities": { name: "Director Vinayak Rao (Parks & Recreational Spaces)", handle: "@VinayakRaoParks" },
        "Other": { name: "Officer Amit Deshpande (Ward 4 Lead)", handle: "@OfficerWard4_Amit" }
      };
      
      const officerInfo = officers[finalCategory as keyof typeof officers] || officers["Other"];
      
      const escalation = {
        slaHours,
        deadlineAt: deadline.toISOString(),
        responsibleOfficer: officerInfo.name,
        officerHandle: officerInfo.handle,
        escalationStage: "Active",
        draftCallout: `📝 SLA COUNTDOWN: "${title}" reported. Responsible officer: ${officerInfo.name}. SLA window is ${slaHours} hours.`,
        lastCheckedAt: new Date().toISOString()
      };
      
      const newIssue = {
        id: `iss-${Date.now()}`,
        title,
        description,
        category: finalCategory,
        urgency: finalUrgency,
        latitude: Number(latitude) || 50,
        longitude: Number(longitude) || 50,
        status: "Reported",
        reportedBy: reportedBy || "Anonymous Resident",
        reportedAt: new Date().toISOString(),
        validations: [],
        comments: [],
        imageUrl: imageUrl || "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=600",
        aiAnalysis,
        escalation
      };
      
      const issues = readIssues();
      issues.unshift(newIssue);
      writeIssues(issues);
      
      res.json(newIssue);
    } catch (err: any) {
      console.error("Error creating issue:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // Validate / Upvote an issue
  app.post("/api/issues/:id/validate", (req, res) => {
    try {
      const { id } = req.params;
      const { email } = req.body;
      const issues = readIssues();
      const idx = issues.findIndex(i => i.id === id);
      if (idx === -1) {
        return res.status(404).json({ error: "Issue not found" });
      }
      
      const issue = issues[idx];
      if (!issue.validations.includes(email)) {
        issue.validations.push(email);
        if (issue.validations.length >= 3 && issue.status === "Reported") {
          issue.status = "Verified";
        }
        writeIssues(issues);
      }
      res.json(issue);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Add Comment to an issue
  app.post("/api/issues/:id/comment", (req, res) => {
    try {
      const { id } = req.params;
      const { userName, text } = req.body;
      const issues = readIssues();
      const idx = issues.findIndex(i => i.id === id);
      if (idx === -1) {
        return res.status(404).json({ error: "Issue not found" });
      }
      
      const issue = issues[idx];
      const newComment = {
        id: `c-${Date.now()}`,
        userName,
        text,
        createdAt: new Date().toISOString()
      };
      issue.comments.push(newComment);
      writeIssues(issues);
      res.json(issue);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Update Status of an issue
  app.post("/api/issues/:id/status", (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const issues = readIssues();
      const idx = issues.findIndex(i => i.id === id);
      if (idx === -1) {
        return res.status(404).json({ error: "Issue not found" });
      }
      
      const issue = issues[idx];
      issue.status = status;
      writeIssues(issues);
      res.json(issue);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Programmatic Escalation Check and Automated Callout generation
  app.post("/api/check-escalations", async (req, res) => {
    try {
      const issues = readIssues();
      const logs: string[] = [];
      const now = new Date();
      
      logs.push(`Running SLA Check... Current Time: ${now.toLocaleDateString()} ${now.toLocaleTimeString()}`);
      logs.push(`Loaded ${issues.length} active records from filesystem.`);
      
      let updatedCount = 0;
      
      for (const issue of issues) {
        if (issue.status === "Resolved") {
          continue;
        }
        
        if (!issue.escalation) {
          continue;
        }
        
        const deadline = new Date(issue.escalation.deadlineAt);
        const hoursOverdue = (now.getTime() - deadline.getTime()) / (1000 * 60 * 60);
        
        logs.push(`Checking #${issue.id} [${issue.title}] (SLA Deadline: ${deadline.toLocaleDateString()})`);
        
        if (hoursOverdue > 0) {
          const currentStage = issue.escalation.escalationStage;
          
          if (currentStage === "Active") {
            issue.escalation.escalationStage = "Warning Sent";
            logs.push(`⚠️ SLA BREACH WARNING: Issue #${issue.id} has exceeded its SLA by ${hoursOverdue.toFixed(1)} hours.`);
            logs.push(`Triggering warning notice to ${issue.escalation.responsibleOfficer}...`);
            
            const draft = await generateAIEscalationCallout(issue, "Warning Sent");
            issue.escalation.draftCallout = draft;
            issue.escalation.lastCheckedAt = now.toISOString();
            updatedCount++;
          } else if (currentStage === "Warning Sent" || hoursOverdue > 24) {
            issue.escalation.escalationStage = "Escalated & Publicly Published";
            logs.push(`🚨 CRITICAL SLA BREACH: Issue #${issue.id} is still unresolved. Escalating to public channels!`);
            logs.push(`Generating firm AI-powered callout and social media update...`);
            
            const draft = await generateAIEscalationCallout(issue, "Escalated & Publicly Published");
            issue.escalation.draftCallout = draft;
            issue.escalation.lastCheckedAt = now.toISOString();
            updatedCount++;

            // [AUTO-PUBLISH TRIGGER] Save formal report to simulated public social feed/log
            try {
              const feed = readSocialFeed();
              const alreadyExists = feed.some((post: any) => post.issueId === issue.id && post.stage === "Escalated & Publicly Published");
              if (!alreadyExists) {
                const newPost = {
                  id: `feed-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                  issueId: issue.id,
                  issueTitle: issue.title,
                  category: issue.category,
                  urgency: issue.urgency,
                  reportedBy: issue.reportedBy,
                  reportedAt: issue.reportedAt,
                  publishedAt: now.toISOString(),
                  responsibleOfficer: issue.escalation.responsibleOfficer,
                  officerHandle: issue.escalation.officerHandle,
                  stage: "Escalated & Publicly Published",
                  content: draft,
                  likes: Math.floor(Math.random() * 45) + 15,
                  reposts: Math.floor(Math.random() * 20) + 8,
                  views: Math.floor(Math.random() * 600) + 200
                };
                feed.unshift(newPost);
                writeSocialFeed(feed);
                logs.push(`📢 [AUTO-PUBLISH SUCCESS] Data-driven accountability report generated and appended to the public ledger for Issue #${issue.id}`);
              }
            } catch (feedErr: any) {
              logs.push(`❌ Failed to write to simulated social feed: ${feedErr.message}`);
            }
          } else {
            logs.push(`• Issue #${issue.id} is already in state: ${currentStage}`);
          }
        } else {
          logs.push(`✓ Issue #${issue.id} is in compliance. ${Math.abs(hoursOverdue).toFixed(1)} hours remaining.`);
        }
      }
      
      if (updatedCount > 0) {
        writeIssues(issues);
        logs.push(`SLA Check finished. Updated and persisted ${updatedCount} escalation states.`);
      } else {
        logs.push(`SLA Check finished. No stage changes required at this time.`);
      }
      
      res.json({ logs, issues });
    } catch (err: any) {
      console.error("Error in check-escalations:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // API Route: Get Simulated Social Feed
  app.get("/api/social-feed", (req, res) => {
    try {
      res.json(readSocialFeed());
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // API Route: Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", apiConfigured: !!process.env.GEMINI_API_KEY });
  });

  // API Route: AI-powered Issue Triage
  app.post("/api/analyze-issue", async (req, res) => {
    const { title, description, image } = req.body;
    
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      // Graceful high-fidelity offline fallback if API Key is not set yet
      console.warn("GEMINI_API_KEY not configured. Using high-fidelity local urban planning models.");
      return res.json(getFallbackTriage(title, description));
    }

    try {
      const prompt = `You are an expert Smart City Municipal Infrastructure AI. Analyze the following citizen-reported community issue and provide automated triage:
      Title: "${title || 'Untitled Issue'}"
      Description: "${description || 'No description provided'}"
      
      Classify the category into one of these exact values: "Roads & Sidewalks", "Utilities & Water", "Waste & Environment", "Lighting & Electricity", "Public Facilities", "Other".
      Determine urgency from: "Low", "Medium", "High", "Critical".
      Provide a confidence decimal score between 0.0 and 1.0.
      Provide an estimated community impact score between 1 and 100 representing the scope of citizens affected.
      Include 3-4 specific urban planning tags (e.g. "Pavement", "Water Quality", "Waste", "Safety").
      Include 3-4 steps in the resolution actionPlan.
      Include a comforting 2-sentence public announcement summary.

      Return the analysis in JSON format conforming exactly to the responseSchema.`;

      const contents: any[] = [prompt];
      
      // If there's an image base64, attach it for multimodal classification
      if (image && image.startsWith("data:")) {
        const commaIndex = image.indexOf(",");
        if (commaIndex !== -1) {
          const mimeType = image.substring(5, image.indexOf(";"));
          const base64Data = image.substring(commaIndex + 1);
          contents.push({
            inlineData: {
              mimeType,
              data: base64Data
            }
          });
        }
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              urgency: { type: Type.STRING },
              confidence: { type: Type.NUMBER },
              estimatedImpact: { type: Type.INTEGER },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } },
              actionPlan: { type: Type.ARRAY, items: { type: Type.STRING } },
              summary: { type: Type.STRING }
            },
            required: ["category", "urgency", "confidence", "estimatedImpact", "tags", "actionPlan", "summary"]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("No response text from Gemini API.");
      }

      res.json(JSON.parse(text));
    } catch (error: any) {
      console.error("Gemini API Error in analyze-issue:", error);
      res.json(getFallbackTriage(title, description));
    }
  });

  // API Route: AI-powered Predictive Insights
  app.post("/api/predictive-insights", async (req, res) => {
    const { issues } = req.body;

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      console.warn("GEMINI_API_KEY not configured. Using high-fidelity local planning engine insights.");
      return res.json(getFallbackInsights());
    }

    try {
      const serializedIssues = issues.map((iss: any) => ({
        title: iss.title,
        category: iss.category,
        urgency: iss.urgency,
        status: iss.status,
        reportedAt: iss.reportedAt,
        validationsCount: iss.validations?.length || 0
      }));

      const prompt = `You are a Smart City Predictive Urban Planning Engine. Review the following active citizen-reported issue database:
      ${JSON.stringify(serializedIssues, null, 2)}
      
      Based on this hyperlocal data and municipal operations knowledge, provide predictive risk models and prevention insights. 
      Identify 2-3 broader urban trends, 2 future hotspots (with region, riskType, and decimal likelihood 0.0 to 1.0), 
      an estimated budgetary saving string (e.g. \"$12,500 in preventative maintenance\"), and 3 preventative recommendation statements.
      
      Return the analysis in JSON format conforming exactly to the responseSchema.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              trends: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    riskLevel: { type: Type.STRING }
                  },
                  required: ["title", "description", "riskLevel"]
                }
              },
              hotspots: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    region: { type: Type.STRING },
                    riskType: { type: Type.STRING },
                    likelihood: { type: Type.NUMBER }
                  },
                  required: ["region", "riskType", "likelihood"]
                }
              },
              budgetSavings: { type: Type.STRING },
              recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["trends", "hotspots", "budgetSavings", "recommendations"]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("No response text from Gemini API for insights.");
      }

      res.json(JSON.parse(text));
    } catch (error: any) {
      console.error("Gemini API Error in predictive-insights:", error);
      res.json(getFallbackInsights());
    }
  });

  // Vite Middleware Setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Nagrik Seva Server] Live at http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode.`);
  });
}

startServer();
