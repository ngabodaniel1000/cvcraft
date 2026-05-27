import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Cpu, Printer, Mail, Phone, MapPin, Globe, Award, 
  Briefcase, GraduationCap, ArrowRight, User, Key, ArrowLeft, 
  Plus, Check, Star, ShieldAlert, FileText, Send, Eye, RefreshCw, 
  Share2, QrCode, Lock, ChevronRight, Settings, Sliders, Layout, 
  Activity, BookOpen, Volume2, Languages, HelpCircle, DollarSign,
  BriefcaseBusiness, ExternalLink, Sparkle, LogOut, CheckCircle2,
  Trash2, Copy, Trophy
} from "lucide-react";
import { ResumeData, JobApplication } from "../types";
import { LANGUAGES, RESUME_TEMPLATES, COLORS, FONTS, ONBOARDING_SLIDES } from "../data";

interface MobileSimulatorProps {
  activeResume: ResumeData;
  setActiveResume: (resume: ResumeData) => void;
  savedResumes: ResumeData[];
  setSavedResumes: (resumes: ResumeData[]) => void;
  userProfile: any;
  setUserProfile: (profile: any) => void;
  applications: JobApplication[];
  setApplications: (apps: JobApplication[]) => void;
  darkMode: boolean;
}

export default function MobileSimulator({ 
  activeResume, 
  setActiveResume, 
  savedResumes, 
  setSavedResumes, 
  userProfile, 
  setUserProfile,
  applications,
  setApplications,
  darkMode
}: MobileSimulatorProps) {
  
  // Navigation states: 'onboarding' | 'auth' | 'forgot_pass' | 'dashboard' | 'ai_generator' | 'templates' | 'cover_letter' | 'ats_analyzer' | 'scanner' | 'linkedin' | 'interview' | 'pricing' | 'admin'
  const [currentScreen, setCurrentScreen] = useState<string>("onboarding");
  const [onboardingIndex, setOnboardingIndex] = useState(0);
  
  // Auth Form Fields
  const [emailField, setEmailField] = useState("applicant_demo@cvcraft.ai");
  const [passField, setPassField] = useState("password123");
  const [authError, setAuthError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Sub-screens data generators loading state
  const [aiLoading, setAiLoading] = useState(false);
  const [aiLoadingStep, setAiLoadingStep] = useState("");
  
  // Cover Letter Generator Fields
  const [coverLetterInput, setCoverLetterInput] = useState({
    companyName: "Google Cloud Division",
    jobTitle: "Cloud Solutions Architect",
    jobDescription: "Deploy mission critical client workloads, handle kubernetes telemetry metrics, and maintain 99.99% infrastructure uptime."
  });
  const [generatedLetter, setGeneratedLetter] = useState("");
  
  // ATS Analyzer Fields
  const [atsJobDescription, setAtsJobDescription] = useState(
    "Requirements: React Native, Expo, CI/CD Pipeline auditing, Kubernetes clustering, microservice state handling, and 3+ years in mobile fintech application layout management."
  );
  const [atsResult, setAtsResult] = useState<any>(null);

  // Resume Scanner Field
  const [rawOldCvText, setRawOldCvText] = useState(
    "ALEX RIVERA\nEmail: alex.rivera@edu.org | Phone: +1 555-500-1122\nEDUCATION\nTexas State University - BS in Computer Science\nEXPERIENCE\nUniversity Software Tech Hub - Technical Tutor and Developer\nAssisted students in debugging database lock configurations. Contributed core code optimizations to the student app."
  );

  // LinkedIn Optimizer Field & Output
  const [linkedInResult, setLinkedInResult] = useState<any>(null);

  // Interview Prep Questions
  const [interviewQuestions, setInterviewQuestions] = useState<any[]>([]);

  // Application Tracking Fields
  const [newApp, setNewApp] = useState({ company: "", role: "", status: "Applied" as any });
  const [showAddAppDrawer, setShowAddAppDrawer] = useState(false);

  // QR Code share dialogue
  const [showQrModal, setShowQrModal] = useState(false);

  // API Client Alert Message
  const [apiInfoAlert, setApiInfoAlert] = useState<string | null>(null);

  // Simulate loading steps helper
  const triggerLoadingWithSteps = (steps: string[], callback: () => Promise<void>) => {
    setAiLoading(true);
    let i = 0;
    setAiLoadingStep(steps[0]);
    
    const interval = setInterval(() => {
      i++;
      if (i < steps.length) {
        setAiLoadingStep(steps[i]);
      } else {
        clearInterval(interval);
      }
    }, 900);

    setTimeout(async () => {
      try {
        await callback();
      } catch (e: any) {
        setApiInfoAlert(e.message || "Failed execution");
      } finally {
        setAiLoading(false);
        clearInterval(interval);
      }
    }, steps.length * 900);
  };

  // 1. AI Resume Generator Trigger
  const handleAiResumeSubmit = async (e: any) => {
    e.preventDefault();
    const steps = [
      "Analyzing candidate profile constraints...",
      "Formulating customized professional executive summary...",
      "Polishing job bullet points with high-impact system verbs...",
      "Compiling skill matrix and notables keywords...",
      "Synchronizing ATS requirements..."
    ];

    triggerLoadingWithSteps(steps, async () => {
      const response = await fetch("/api/ai/generate-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: activeResume.fullName,
          skills: activeResume.skills.join(", "),
          education: activeResume.education.map(e => `${e.school} - ${e.degree}`).join(", "),
          experience: activeResume.experience.map(exp => `${exp.company} - ${exp.position}`).join(", "),
          jobTitle: activeResume.jobTitle,
          careerGoals: `Excel in target role as ${activeResume.jobTitle} using top parameters`,
          language: activeResume.language
        })
      });

      const result = await response.json();
      if (result) {
        setActiveResume({
          ...activeResume,
          summary: result.summary,
          skills: result.skills || activeResume.skills,
          experience: activeResume.experience.map((exp, index) => ({
            ...exp,
            bulletPoints: index === 0 && result.experienceBulletPoints ? result.experienceBulletPoints : exp.bulletPoints
          })),
          achievements: result.achievements || activeResume.achievements
        });

        if (result.explanation) {
          setApiInfoAlert(result.explanation);
        } else {
          setApiInfoAlert("AI Resume Generated Successfully! The sheet on your right has been optimized.");
        }
        setCurrentScreen("dashboard");
      }
    });
  };

  // 2. AI Cover Letter Composer Trigger
  const handleGenerateCoverLetter = async () => {
    const steps = [
      "Securing target company parameters...",
      "Aligning candidate background credentials...",
      "Writing a high-impact opening statement...",
      "Polishing call to action templates..."
    ];

    triggerLoadingWithSteps(steps, async () => {
      const response = await fetch("/api/ai/generate-cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: coverLetterInput.companyName,
          jobTitle: coverLetterInput.jobTitle,
          jobDescription: coverLetterInput.jobDescription,
          recipientName: "Hiring Manager",
          credentials: activeResume.summary,
          language: activeResume.language
        })
      });

      const result = await response.json();
      if (result && result.letterText) {
        setGeneratedLetter(result.letterText);
        if (result.explanation) setApiInfoAlert(result.explanation);
      }
    });
  };

  // 3. ATS Evaluation Trigger
  const handleAtsEvaluation = async () => {
    const steps = [
      "Parsing active document context...",
      "Evaluating keyword densities against job spec...",
      "Computing ATS compliance vector score...",
      "Formulating strategic skill alignment tips..."
    ];

    triggerLoadingWithSteps(steps, async () => {
      const response = await fetch("/api/ai/analyze-ats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: `${activeResume.fullName} | ${activeResume.jobTitle}\nSummary: ${activeResume.summary}\nSkills: ${activeResume.skills.join(", ")}`,
          jobDescription: atsJobDescription
        })
      });

      const result = await response.json();
      if (result) {
        setAtsResult(result);
        setActiveResume({ ...activeResume, atsScore: result.score });
        if (result.explanation) setApiInfoAlert(result.explanation);
      }
    });
  };

  // 4. Resume Scanner Trigger
  const handleScannerTrigger = async () => {
    const steps = [
      "Extracting structural parameters from layout text...",
      "Decoding name, contact strip, and summary notes...",
      "Rebuilding experience structures & timelines...",
      "Validating academic degrees and certificates..."
    ];

    triggerLoadingWithSteps(steps, async () => {
      const response = await fetch("/api/ai/scan-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldCvText: rawOldCvText })
      });

      const result = await response.json();
      if (result) {
        const parsedResume: ResumeData = {
          id: `scanned-${Date.now()}`,
          title: `Scanned - ${result.fullName || "Candidate"}`,
          fullName: result.fullName || "Alex Rivera",
          email: result.email || "scanned@cvcraft.net",
          phone: result.phone || "+1 555-0100",
          location: result.location || "San Francisco, CA",
          website: result.website || "linkedin.com/in/alex",
          jobTitle: result.jobTitle || "Software Engineer",
          summary: result.summary || "Legacy resume decrypted successfully with advanced parsing modules.",
          skills: result.skills || ["Software Development"],
          education: result.education?.map((edu: any, i: number) => ({
            id: `scan-edu-${i}`,
            school: edu.school || "State University",
            degree: edu.degree || "Bachelor of Science",
            startDate: edu.startDate || "2018",
            endDate: edu.endDate || "2022",
            description: edu.description || ""
          })) || [],
          experience: result.experience?.map((exp: any, i: number) => ({
            id: `scan-exp-${i}`,
            company: exp.company || "Corporate Tech Inc",
            position: exp.position || "Senior Developer",
            startDate: exp.startDate || "2022",
            endDate: exp.endDate || "Present",
            description: exp.description || "",
            bulletPoints: exp.bulletPoints || []
          })) || [],
          achievements: result.achievements || ["Optimized internal delivery timelines."],
          templateId: "ats",
          themeColor: "#0f172a",
          fontFamily: "font-sans",
          language: activeResume.language
        };

        setActiveResume(parsedResume);
        setSavedResumes([parsedResume, ...savedResumes]);
        if (result.explanation) setApiInfoAlert(result.explanation);
        setCurrentScreen("dashboard");
      }
    });
  };

  // 5. LinkedIn Profile Optimizer Trigger
  const handleLinkedInOptimizer = async () => {
    const steps = [
      "Extracting critical skill sets...",
      "Generating strategic search engine headlines...",
      "Formatting bio content for optimum networking..."
    ];

    triggerLoadingWithSteps(steps, async () => {
      const response = await fetch("/api/ai/optimize-linkedin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          summary: activeResume.summary,
          jobTitle: activeResume.jobTitle,
          skills: activeResume.skills.join(", ")
        })
      });

      const result = await response.json();
      if (result) {
        setLinkedInResult(result);
      }
    });
  };

  // 6. Interview Questions Tool Trigger
  const handleInterviewQuestionsTrigger = async () => {
    const steps = [
      "Analyzing field matrices...",
      "Rebuilding target behavioural scenarios...",
      "Assembling optimized technical advice parameters..."
    ];

    triggerLoadingWithSteps(steps, async () => {
      const response = await fetch("/api/ai/generate-interview-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          summary: activeResume.summary,
          jobTitle: activeResume.jobTitle,
          skills: activeResume.skills.join(", ")
        })
      });

      const result = await response.json();
      if (result && result.questions) {
        setInterviewQuestions(result.questions);
      }
    });
  };

  // Handle Auth submission
  const handleAuthSubmit = (e: any) => {
    e.preventDefault();
    if (!emailField.trim() || !passField.trim()) {
      setAuthError("Please fill out all credentials.");
      return;
    }
    setAuthError("");
    setSuccessMsg("Logged in successfully! Loading CVCraft Workspace...");
    setTimeout(() => {
      setUserProfile({
        ...userProfile,
        email: emailField,
        fullName: emailField.split("@")[0].toUpperCase()
      });
      setCurrentScreen("dashboard");
      setSuccessMsg("");
    }, 1200);
  };

  // Add Job Tracking item
  const handleAddApplication = () => {
    if (!newApp.company || !newApp.role) return;
    const addedApp: JobApplication = {
      id: `app-${Date.now()}`,
      company: newApp.company,
      role: newApp.role,
      status: newApp.status,
      date: new Date().toISOString().split("T")[0]
    };
    setApplications([addedApp, ...applications]);
    setNewApp({ company: "", role: "", status: "Applied" });
    setShowAddAppDrawer(false);
  };

  // Delete resume
  const handleDeleteResume = (id: string, e: any) => {
    e.stopPropagation();
    const updated = savedResumes.filter(r => r.id !== id);
    setSavedResumes(updated);
    if (activeResume.id === id) {
      if (updated.length > 0) setActiveResume(updated[0]);
    }
  };

  // Quick select dynamic presets helper
  const loadPresetResume = (presetKey: 'student' | 'professional') => {
    const source = presetKey === 'student' ? '/src/data.ts student' : '/src/data.ts professional';
    const datasets = require("../data").MOCK_PERSONAS;
    const item = datasets[presetKey];
    if (item) {
      setActiveResume({ ...item, id: `demo-${presetKey}-${Date.now()}` });
      setSavedResumes([{ ...item, id: `demo-${presetKey}-${Date.now()}` }, ...savedResumes]);
      setApiInfoAlert(`Pre-loaded ${presetKey === 'student' ? 'Alex Rivera (Tech Intern)' : 'Catherine Mbaye (Senior Architect)'} profile! See the sheet update instantly.`);
    }
  };

  return (
    <div id="ios-smartphone-shell" className="w-[380px] h-[780px] bg-slate-900 rounded-[50px] p-3.5 shadow-2xl border-4 border-slate-700/80 flex flex-col relative select-none shrink-0 overflow-hidden">
      
      {/* Speaker and Notch Area */}
      <div id="smartphone-notch-housing" className="absolute top-0 left-12 right-12 h-6 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-center gap-2">
        <div id="smartphone-notch-earpiece" className="w-16 h-1 bg-slate-800 rounded-full"></div>
        <div id="smartphone-notch-camera" className="w-2.5 h-2.5 rounded-full bg-slate-800/80"></div>
      </div>

      {/* Internal Screen Content Container */}
      <div id="smartphone-screen" className="w-full h-full rounded-[38px] overflow-hidden flex flex-col relative bg-[#09090b] text-zinc-100">
        
        {/* iOS Top Status Bar Space */}
        <div id="ios-status-bar" className="h-8 pt-2.5 px-6 flex justify-between text-2xs font-bold font-mono tracking-tight text-zinc-400 opacity-80 z-40 select-none">
          <span>09:41</span>
          <div className="flex items-center gap-1.5">
            <Languages size={10} className="text-zinc-400" />
            <span className="text-[9px] font-sans uppercase text-zinc-400">{activeResume.language}</span>
            <span className="text-zinc-400">LTE</span>
            <div className="w-4 h-2.5 border border-zinc-600 rounded-3xs p-0.5 flex items-center"><div className="w-full h-full bg-zinc-300 rounded-4xs"></div></div>
          </div>
        </div>

        {/* Global Alert Notification Drawer */}
        <AnimatePresence>
          {apiInfoAlert && (
            <motion.div 
              id="global-alert"
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -60, opacity: 0 }}
              className="absolute top-10 left-3 right-3 bg-indigo-600 dark:bg-indigo-700 text-white p-3 rounded-xl shadow-lg z-50 text-2xs text-left"
            >
              <div className="flex gap-1.5 items-start">
                <Sparkles size={14} className="shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-bold">CVCraft Intelligence Alert</p>
                  <p className="mt-0.5 opacity-90 leading-normal">{apiInfoAlert}</p>
                </div>
              </div>
              <button 
                id="alert-dismiss-btn"
                onClick={() => setApiInfoAlert(null)} 
                className="mt-2 w-full text-center bg-white/20 hover:bg-white/30 active:bg-white/40 border border-white/20 py-1 rounded-md font-semibold text-[10px]"
              >
                Accept and Acknowledge
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Full Screen Loading overlay */}
        <AnimatePresence>
          {aiLoading && (
            <motion.div 
              id="ai-processing-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/90 z-50 flex flex-col items-center justify-center p-6 text-center text-white"
            >
              <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 via-pink-500 to-amber-400 p-0.5 rounded-full animate-spin">
                <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                  <Sparkles className="text-indigo-400 animate-pulse" size={24} />
                </div>
              </div>
              <p className="text-sm font-extrabold mt-6 bg-gradient-to-r from-indigo-300 to-indigo-100 bg-clip-text text-transparent">CVCraft AI Core Processing</p>
              
              <motion.div 
                key={aiLoadingStep}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xs text-indigo-200/80 mt-2 font-mono h-6 overflow-hidden max-w-xs leading-normal"
              >
                &gt; {aiLoadingStep}...
              </motion.div>
              
              <div className="w-32 h-1 bg-slate-900 rounded-full mt-6 overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full animate-[loading_4.5s_ease-out_infinite]"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MAIN SCREENS DETAILED CONTENT */}
        <div id="smartphone-body" className="flex-1 overflow-y-auto px-4 pb-6 flex flex-col pt-2">
          
          {/* ==================================================== */}
          {/* SCREEN 1: ONBOARDING CAROUSEL */}
          {/* ==================================================== */}
          {currentScreen === "onboarding" && (
            <div id="screen-onboarding" className="flex-1 flex flex-col justify-between py-2 text-center">
              <div>
                <div className="flex items-center justify-center gap-1.5 mt-2">
                  <div className="w-7 h-7 bg-gradient-to-tr from-indigo-600 to-indigo-400 rounded-lg flex items-center justify-center text-white shadow font-black text-xs">CV</div>
                  <span className="font-extrabold text-sm tracking-tight">CVCraft AI</span>
                </div>
                
                {/* Visual Graphic representation */}
                <div className="h-44 w-full bg-indigo-600/5 rounded-2xl border border-indigo-500/10 mt-6 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-radial-gradient from-indigo-500/10 to-transparent"></div>
                  {onboardingIndex === 0 && (
                    <div className="flex flex-col items-center animate-fade-in text-center p-4">
                      <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-2 shadow">
                        <Sparkles size={20} className="animate-pulse" />
                      </div>
                      <p className="font-bold text-xs">Gemini CV Engine</p>
                      <p className="text-[10px] opacity-70 mt-1">Structured career parsing and optimized generation</p>
                    </div>
                  )}
                  {onboardingIndex === 1 && (
                    <div className="flex flex-col items-center animate-fade-in text-center p-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-2 shadow">
                        <Cpu size={20} />
                      </div>
                      <p className="font-bold text-xs">ATS Core Scanners</p>
                      <p className="text-[10px] opacity-70 mt-1">Target keyword densities & metric comparisons</p>
                    </div>
                  )}
                  {onboardingIndex === 2 && (
                    <div className="flex flex-col items-center animate-fade-in text-center p-4">
                      <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-2 shadow">
                        <Printer size={20} />
                      </div>
                      <p className="font-bold text-xs">A4 Format Export</p>
                      <p className="text-[10px] opacity-70 mt-1">Perfect corporate vector layouts direct to PDF</p>
                    </div>
                  )}
                </div>

                <h2 className="text-sm font-black mt-5 px-2 text-slate-900 dark:text-white leading-tight">
                  {ONBOARDING_SLIDES[onboardingIndex].title}
                </h2>
                <p className="text-2xs opacity-75 mt-2 px-4 leading-relaxed">
                  {ONBOARDING_SLIDES[onboardingIndex].description}
                </p>
              </div>

              <div>
                {/* Carousel Index Indicator Dots */}
                <div className="flex justify-center gap-1.5 mb-5">
                  {ONBOARDING_SLIDES.map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => setOnboardingIndex(i)}
                      className={`h-1.5 rounded-full transition-all ${onboardingIndex === i ? 'w-5 bg-indigo-600' : 'w-1.5 bg-slate-300 dark:bg-slate-800'}`}
                    ></button>
                  ))}
                </div>

                {onboardingIndex < 2 ? (
                  <button 
                    id="onboarding-next-btn"
                    onClick={() => setOnboardingIndex(onboardingIndex + 1)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold py-2.5 rounded-xl text-3xs flex items-center justify-center gap-1.5 shadow"
                  >
                    <span>Continue Journey</span>
                    <ArrowRight size={12} />
                  </button>
                ) : (
                  <button 
                    id="onboarding-get-started"
                    onClick={() => setCurrentScreen("auth")}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold py-2.5 rounded-xl text-3xs flex items-center justify-center gap-1.5 shadow"
                  >
                    <span>Get Started</span>
                    <ArrowRight size={12} />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* SCREEN 2: AUTHORIZATION (LOGIN & SIMULATION) */}
          {/* ==================================================== */}
          {currentScreen === "auth" && (
            <div id="screen-auth" className="flex-grow flex flex-col justify-between py-2 text-left">
              <div>
                <button 
                  id="auth-back"
                  onClick={() => setCurrentScreen("onboarding")} 
                  className="p-1 px-2.5 bg-slate-100 dark:bg-slate-900 rounded-lg text-2xs mb-4 flex items-center gap-1 self-start"
                >
                  <ArrowLeft size={10} /> Back
                </button>
                
                <h2 className="text-sm font-black text-slate-900 dark:text-white">Secure Job-Seeker Access</h2>
                <p className="text-3xs opacity-85 mt-0.5 leading-relaxed">Store your documents securely on the cloud. Real-time synchronizations enabled.</p>
                
                {authError && <p className="text-red-500 font-bold mt-2.5 text-3xs">{authError}</p>}
                {successMsg && <p className="text-emerald-500 font-bold mt-2.5 text-3xs">{successMsg}</p>}

                <form id="auth-form" onSubmit={handleAuthSubmit} className="space-y-3 mt-4">
                  <div className="space-y-1">
                    <label className="text-3xs font-semibold uppercase opacity-65">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 text-slate-400" size={12} />
                      <input 
                        id="auth-email-input"
                        type="email" 
                        value={emailField}
                        onChange={(e) => setEmailField(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-2xs rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-medium"
                        placeholder="john.doe@academic.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-3xs font-semibold uppercase opacity-65">Access Password</label>
                    <div className="relative">
                      <Key className="absolute left-3 top-2.5 text-slate-400" size={12} />
                      <input 
                        id="auth-password-input"
                        type="password" 
                        value={passField}
                        onChange={(e) => setPassField(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-2xs rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-medium"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <div className="text-right">
                    <button 
                      id="auth-forgot-trigger"
                      type="button" 
                      onClick={() => {
                        setSuccessMsg("Simulated Reset instructions dispatched to " + emailField);
                        setTimeout(() => setSuccessMsg(""), 4000);
                      }}
                      className="text-3xs text-indigo-500 hover:underline font-bold"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <button 
                    id="auth-login-btn"
                    type="submit"
                    className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-3xs shadow"
                  >
                    Authenticate with Credentials
                  </button>
                </form>

                {/* Divider Line */}
                <div className="flex items-center gap-2 mt-5 text-3xs opacity-50">
                  <div className="flex-1 h-[1px] bg-slate-300 dark:bg-slate-800"></div>
                  <span>OR CONTINUE WITH</span>
                  <div className="flex-1 h-[1px] bg-slate-300 dark:bg-slate-800"></div>
                </div>

                {/* Simulated Google SSO button */}
                <button 
                  id="google-sso-btn"
                  onClick={() => {
                    setSuccessMsg("OAuth requested. Synchronizing Google Sign-In secure API flow...");
                    setTimeout(() => {
                      setUserProfile({
                        email: "google_applicant@gmail.com",
                        fullName: "DANIEL NGABO",
                        isPremium: true,
                        subscriptionPlan: "Premium"
                      });
                      setCurrentScreen("dashboard");
                      setSuccessMsg("");
                      setApiInfoAlert("Welcome Daniel! Synchronized and upgraded smoothly. Choose any Corporate/Creative templates!");
                    }, 1400);
                  }}
                  className="w-full mt-3 bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold py-2 rounded-xl text-3xs flex items-center justify-center gap-2 shadow-2xs"
                >
                  <img src="https://images.squarespace-cdn.com/content/v1/5f1b1c7dc49767280b18f673/0e696614-f4bc-48c9-940d-ee5cfa4a34b3/Google+Sso.png" className="w-3.5 h-3.5 object-contain" referrerPolicy="no-referrer" />
                  <span>Authenticate with Google Account</span>
                </button>
              </div>

              {/* Persona Fast Test Sandbox */}
              <div className="bg-gradient-to-r from-indigo-50/10 to-indigo-950/20 border border-indigo-500/15 rounded-xl p-3 text-left">
                <p className="text-3xs font-extrabold text-indigo-500 uppercase tracking-widest flex items-center gap-1">
                  <Sliders size={10} /> Recruiter sandbox demo
                </p>
                <p className="text-4xs text-slate-400 mt-1 lines-2">Populate instantly with detailed resumes matching job seekers' and students' actual parameters.</p>
                <div className="grid grid-cols-2 gap-1.5 mt-2.5">
                  <button 
                    id="preset-student-btn"
                    onClick={() => {
                      loadPresetResume('student');
                      setUserProfile({ fullName: "Alex Rivera", email: "alex.rivera@edu.org", isPremium: false, subscriptionPlan: "Free" });
                      setCurrentScreen("dashboard");
                    }} 
                    className="p-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 active:bg-indigo-500/30 text-indigo-400 font-extrabold rounded-md text-[10px] break-words text-center"
                  >
                    Alex (Junior Student)
                  </button>
                  <button 
                    id="preset-pro-btn"
                    onClick={() => {
                      loadPresetResume('professional');
                      setUserProfile({ fullName: "Catherine Mbaye", email: "c.mbaye@cvcraft.net", isPremium: true, subscriptionPlan: "Premium" });
                      setCurrentScreen("dashboard");
                    }}
                    className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 active:bg-emerald-500/30 text-emerald-400 font-extrabold rounded-md text-[10px] break-words text-center"
                  >
                    Catherine (Senior Exec)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* SCREEN 3: EXECUTIVE RESUME DASHBOARD */}
          {/* ==================================================== */}
          {currentScreen === "dashboard" && (
            <div id="screen-dashboard" className="space-y-4 text-left">
              {/* Profile Header Block */}
              <div className="flex justify-between items-center py-1">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 uppercase bg-indigo-600 text-white font-extrabold rounded-full flex items-center justify-center text-xs shadow">
                    {userProfile.fullName?.substring(0, 2) || "JD"}
                  </div>
                  <div>
                    <h3 className="text-xs font-black tracking-tight flex items-center gap-1">
                      {userProfile.fullName || "John Doe"}
                      {userProfile.isPremium && <span className="text-[8px] bg-amber-500 text-slate-950 font-black px-1 py-0.5 rounded-4xs flex items-center gap-0.5"><Star size={8} fill="currentColor" />PREMIUM</span>}
                    </h3>
                    <p className="text-4xs opacity-75">{userProfile.email || "applicant@cvcraft.net"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button 
                    id="nav-to-admin"
                    onClick={() => setCurrentScreen("admin")} 
                    title="Developer Portal"
                    className="p-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-500"
                  >
                    <Sliders size={12} />
                  </button>
                  <button 
                    id="nav-logout"
                    onClick={() => {
                      setCurrentScreen("auth");
                      setSavedResumes([]);
                    }}
                    title="Exit"
                    className="p-1.5 bg-rose-500/10 text-rose-500 rounded-lg"
                  >
                    <LogOut size={12} />
                  </button>
                </div>
              </div>

              {/* Subscriptions upgrade Banner for Free Tiers */}
              {!userProfile.isPremium && (
                <div id="upgrade-promo-banner" className="bg-gradient-to-r from-amber-500/20 to-pink-500/10 border border-amber-500/20 p-2.5 rounded-xl flex items-center justify-between text-left">
                  <div className="flex-1 pr-2">
                    <p className="text-[10px] font-black text-amber-500 flex items-center gap-1"><Sparkles size={11} /> Unchain Unlimited AI</p>
                    <p className="text-4xs text-slate-400 mt-0.5 leading-normal">Unlock all executive templates (Corporate, Creative) & unlimited matching diagnostics matching.</p>
                  </div>
                  <button 
                    id="promo-upgrade-btn"
                    onClick={() => setCurrentScreen("pricing")}
                    className="bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-slate-950 text-[9px] font-black px-2.5 py-1.5 rounded-lg shadow shrink-0"
                  >
                    Upgrade
                  </button>
                </div>
              )}

              {/* Resume Analytics Stats Matrix */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl text-left">
                  <p className="text-4xs uppercase tracking-widest opacity-60 font-bold">Resumes Generated</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white mt-1 flex items-baseline gap-1">
                    {savedResumes.length} <span className="text-4xs opacity-50">Saved files</span>
                  </p>
                </div>
                <div className="p-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl text-left">
                  <p className="text-4xs uppercase tracking-widest opacity-60 font-bold">Avg. ATS Core Score</p>
                  <p className="text-sm font-black text-emerald-500 mt-1 flex items-baseline gap-1">
                    {activeResume.atsScore || 74}% <span className="text-4xs opacity-50">Match score</span>
                  </p>
                </div>
              </div>

              {/* List of Resumes Saved */}
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <h4 className="text-xs font-black">Your Interactive CV Vault</h4>
                  <button 
                    id="vault-create-new-btn"
                    onClick={() => {
                      const newDoc: ResumeData = {
                        id: `resume-${Date.now()}`,
                        title: "New Draft Resume",
                        fullName: "Daniel Ngabo",
                        email: "ngabodaniel1000@gmail.com",
                        phone: "+250 788 123 456",
                        location: "Kigali, Rwanda",
                        website: "cvcraft.ai/ngabo",
                        jobTitle: "Software Engineer Specialist",
                        summary: "Result-driven candidate passionate about web architecture strategies and engineering clean APIs.",
                        skills: ["React", "TypeScript", "Node.js", "Express", "RESTful Routing"],
                        education: [{ id: "edu-init", school: "University of Rwanda", degree: "B.S. Information Systems", startDate: "2021", endDate: "2025", description: "" }],
                        experience: [{ id: "exp-init", company: "Local Tech Corp", position: "Fullstack Developer", startDate: "2025", endDate: "Present", description: "", bulletPoints: ["Integrated core user validation tables", "Maintained responsive interfaces"] }],
                        achievements: ["Successfully deployed web dashboard systems"],
                        templateId: "modern",
                        themeColor: "#4338ca",
                        fontFamily: "font-sans",
                        language: "en"
                      };
                      setActiveResume(newDoc);
                      setSavedResumes([newDoc, ...savedResumes]);
                    }}
                    className="text-4xs text-indigo-500 hover:text-indigo-600 font-bold flex items-center gap-0.5"
                  >
                    <Plus size={8} /> Create New
                  </button>
                </div>

                <div className="space-y-1.5 max-h-[120px] overflow-y-auto pr-1">
                  {savedResumes.length === 0 ? (
                    <div className="text-center p-3.5 bg-slate-100 dark:bg-slate-900 rounded-xl">
                      <p className="text-3xs text-slate-400 italic">No files in folder. Create some above!</p>
                    </div>
                  ) : (
                    savedResumes.map((res) => (
                      <div 
                        key={res.id}
                        onClick={() => setActiveResume(res)}
                        className={`p-2 rounded-xl flex items-center justify-between cursor-pointer border transition-all ${activeResume.id === res.id ? 'bg-indigo-600/10 border-indigo-500' : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-200/50'}`}
                      >
                        <div className="flex items-center gap-2">
                          <FileText size={14} className={activeResume.id === res.id ? 'text-indigo-500' : 'text-slate-400'} />
                          <div className="text-left">
                            <p className="text-2xs font-extrabold text-slate-900 dark:text-white truncate max-w-[150px]">{res.title}</p>
                            <p className="text-[9px] opacity-60 uppercase">{res.templateId} • {res.language}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <button 
                            id={`res-delete-${res.id}`}
                            onClick={(e) => handleDeleteResume(res.id, e)}
                            className="p-1 text-slate-400 hover:text-rose-500"
                            title="Delete file"
                          >
                            <Trash2 size={11} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* CORE INTELLIGENCE SERVICES MENU */}
              <div className="space-y-1.5 pt-1">
                <h4 className="text-xs font-black">CVCraft AI Toolbelt</h4>
                
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    id="tool-ai-gen"
                    onClick={() => setCurrentScreen("ai_generator")}
                    className="p-2.5 bg-gradient-to-r from-indigo-600/10 to-indigo-600/2 bg-slate-100 dark:bg-slate-900 hover:bg-indigo-600/5 hover:border-indigo-600/30 border border-slate-200 dark:border-slate-800 rounded-xl text-left flex flex-col gap-1.5 transition-all"
                  >
                    <div className="p-1.5 bg-indigo-600 text-white rounded-lg w-fit shadow-xs"><Sparkles size={12} /></div>
                    <div>
                      <h5 className="text-4xs font-bold uppercase tracking-wider text-slate-400">Services</h5>
                      <p className="text-2xs font-extrabold">AI Resume Writer</p>
                    </div>
                  </button>

                  <button 
                    id="tool-ats-anal"
                    onClick={() => setCurrentScreen("ats_analyzer")}
                    className="p-2.5 bg-gradient-to-r from-emerald-600/10 to-emerald-600/2 bg-slate-100 dark:bg-slate-900 hover:bg-emerald-600/5 hover:border-emerald-600/30 border border-slate-200 dark:border-slate-800 rounded-xl text-left flex flex-col gap-1.5 transition-all"
                  >
                    <div className="p-1.5 bg-emerald-600 text-white rounded-lg w-fit shadow-xs"><Cpu size={12} /></div>
                    <div>
                      <h5 className="text-4xs font-bold uppercase tracking-wider text-slate-400">Verification</h5>
                      <p className="text-2xs font-extrabold">ATS Job Match</p>
                    </div>
                  </button>

                  <button 
                    id="tool-cover-letter"
                    onClick={() => setCurrentScreen("cover_letter")}
                    className="p-2.5 bg-gradient-to-r from-amber-600/10 to-amber-600/2 bg-slate-100 dark:bg-slate-900 hover:bg-amber-600/5 hover:border-amber-600/30 border border-slate-200 dark:border-slate-800 rounded-xl text-left flex flex-col gap-1.5 transition-all"
                  >
                    <div className="p-1.5 bg-amber-600 text-white rounded-lg w-fit shadow-xs"><Mail size={12} /></div>
                    <div>
                      <h5 className="text-4xs font-bold uppercase tracking-wider text-slate-400">Outreach</h5>
                      <p className="text-2xs font-extrabold">AI Cover Letter</p>
                    </div>
                  </button>

                  <button 
                    id="tool-scanner"
                    onClick={() => setCurrentScreen("scanner")}
                    className="p-2.5 bg-gradient-to-r from-sky-600/10 to-sky-600/2 bg-slate-100 dark:bg-slate-900 hover:bg-sky-600/5 hover:border-sky-600/30 border border-slate-200 dark:border-slate-800 rounded-xl text-left flex flex-col gap-1.5 transition-all"
                  >
                    <div className="p-1.5 bg-sky-600 text-white rounded-lg w-fit shadow-xs"><RefreshCw size={12} /></div>
                    <div>
                      <h5 className="text-4xs font-bold uppercase tracking-wider text-slate-400">Migrator</h5>
                      <p className="text-2xs font-extrabold">Legacy CV Scanner</p>
                    </div>
                  </button>

                  <button 
                    id="tool-linkedin"
                    onClick={() => {
                      setCurrentScreen("linkedin");
                      handleLinkedInOptimizer();
                    }}
                    className="p-2.5 bg-gradient-to-r from-violet-600/10 to-violet-600/2 bg-slate-100 dark:bg-slate-900 hover:bg-violet-600/5 hover:border-violet-600/30 border border-slate-200 dark:border-slate-800 rounded-xl text-left flex flex-col gap-1.5 transition-all"
                  >
                    <div className="p-1.5 bg-violet-600 text-white rounded-lg w-fit shadow-xs"><Sliders size={12} /></div>
                    <div>
                      <h5 className="text-4xs font-bold uppercase tracking-wider text-slate-400">Social</h5>
                      <p className="text-2xs font-extrabold">LinkedIn Optimizer</p>
                    </div>
                  </button>

                  <button 
                    id="tool-interview"
                    onClick={() => {
                      setCurrentScreen("interview");
                      handleInterviewQuestionsTrigger();
                    }}
                    className="p-2.5 bg-gradient-to-r from-pink-600/10 to-pink-600/2 bg-slate-100 dark:bg-slate-900 hover:bg-pink-600/5 hover:border-pink-600/30 border border-slate-200 dark:border-slate-800 rounded-xl text-left flex flex-col gap-1.5 transition-all"
                  >
                    <div className="p-1.5 bg-pink-600 text-white rounded-lg w-fit shadow-xs"><HelpCircle size={12} /></div>
                    <div>
                      <h5 className="text-4xs font-bold uppercase tracking-wider text-slate-400">Coaching</h5>
                      <p className="text-2xs font-extrabold">Mock Interview</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* LIVE APPLICATION PROGRESS TRACKER */}
              <div className="border border-slate-200 dark:border-slate-800/80 p-3 rounded-xl space-y-2 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black flex items-center gap-1"><CheckCircle2 size={13} className="text-indigo-500" /> Active Applications</span>
                  <button 
                    id="add-app-tracker-btn"
                    onClick={() => setShowAddAppDrawer(!showAddAppDrawer)} 
                    className="text-[9px] bg-indigo-600 text-white px-2 py-0.5 rounded-md font-bold"
                  >
                    Add Row
                  </button>
                </div>

                {showAddAppDrawer && (
                  <div className="p-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2 text-2xs animate-fade-in">
                    <input 
                      id="app-company-input"
                      type="text" 
                      placeholder="Company (Google, Netflix...)" 
                      value={newApp.company} 
                      onChange={(e) => setNewApp({ ...newApp, company: e.target.value })}
                      className="w-full p-2 bg-white dark:bg-slate-950 rounded-lg text-3xs border dark:border-slate-800"
                    />
                    <input 
                      id="app-role-input"
                      type="text" 
                      placeholder="Role (Front-end Eng...)" 
                      value={newApp.role} 
                      onChange={(e) => setNewApp({ ...newApp, role: e.target.value })}
                      className="w-full p-2 bg-white dark:bg-slate-950 rounded-lg text-3xs border dark:border-slate-800"
                    />
                    <select 
                      id="app-status-select"
                      value={newApp.status}
                      onChange={(e) => setNewApp({ ...newApp, status: e.target.value as any })}
                      className="w-full p-2 bg-white dark:bg-slate-950 rounded-lg text-3xs border dark:border-slate-800 font-sans"
                    >
                      <option value="Applied">Applied</option>
                      <option value="Interview">Interview</option>
                      <option value="Offer">Offer Received</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                    <button 
                      id="app-save-row"
                      onClick={handleAddApplication} 
                      className="w-full py-1 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold rounded-lg text-3xs"
                    >
                      Save to Dashboard
                    </button>
                  </div>
                )}

                <div className="space-y-1.5 max-h-[110px] overflow-y-auto pr-1">
                  {applications.length === 0 ? (
                    <p className="text-4xs text-slate-400 italic">No job application columns monitored.</p>
                  ) : (
                    applications.map((app) => (
                      <div id={`app-item-${app.id}`} key={app.id} className="text-2xs bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-lg flex justify-between items-center">
                        <div>
                          <p className="font-extrabold">{app.role}</p>
                          <p className="text-3xs opacity-60">{app.company} • {app.date}</p>
                        </div>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                          app.status === 'Offer' ? 'bg-emerald-500/10 text-emerald-500' :
                          app.status === 'Interview' ? 'bg-amber-500/10 text-amber-500' :
                          app.status === 'Rejected' ? 'bg-rose-500/10 text-rose-500' :
                          'bg-indigo-500/10 text-indigo-500'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* SCREEN 4: AI RESUME GENERATOR INPUT PANELS */}
          {/* ==================================================== */}
          {currentScreen === "ai_generator" && (
            <div id="screen-ai-gen" className="text-left space-y-3.5">
              <div className="flex items-center gap-2 mb-1">
                <button 
                  id="ai-gen-back"
                  onClick={() => setCurrentScreen("dashboard")} 
                  className="p-1 bg-slate-100 dark:bg-slate-900 rounded-lg"
                >
                  <ArrowLeft size={12} />
                </button>
                <span className="text-xs font-black">AI CV Generator Builder</span>
              </div>

              <div className="bg-gradient-to-r from-indigo-500/10 to-transparent p-3 rounded-xl border border-indigo-500/20 text-2xs">
                <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1"><Sparkles size={12} className="text-indigo-400 animate-pulse" /> Re-engineer with intelligence</p>
                <p className="text-4xs mt-0.5 opacity-75">Modify fields below. When clicking generate, Gemini will compose summaries, experience bullets, and structure the sheet.</p>
              </div>

              <form id="ai-generator-form" onSubmit={handleAiResumeSubmit} className="space-y-3 text-2xs">
                <div className="space-y-1">
                  <label className="text-4xs uppercase font-extrabold opacity-60">Full Candidate Name</label>
                  <input 
                    id="gen-fullName-input"
                    type="text" 
                    value={activeResume.fullName} 
                    onChange={(e) => setActiveResume({ ...activeResume, fullName: e.target.value })}
                    className="w-full p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border dark:border-slate-800"
                    placeholder="E.g. Dr. Daniel Ngabo"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs uppercase font-extrabold opacity-60">Target Job Title</label>
                  <input 
                    id="gen-jobTitle-input"
                    type="text" 
                    value={activeResume.jobTitle} 
                    onChange={(e) => setActiveResume({ ...activeResume, jobTitle: e.target.value })}
                    className="w-full p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border dark:border-slate-800"
                    placeholder="E.g. Senior Software Architect"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs uppercase font-extrabold opacity-60">Skills (Comma-separated)</label>
                  <input 
                    id="gen-skills-input"
                    type="text" 
                    value={activeResume.skills.join(", ")} 
                    onChange={(e) => setActiveResume({ ...activeResume, skills: e.target.value.split(",").map(s => s.trim()) })}
                    className="w-full p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border dark:border-slate-800"
                    placeholder="React, TypeScript, AWS, CI/CD"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs uppercase font-extrabold opacity-60">Education Overview</label>
                  <input 
                    id="gen-education-input"
                    type="text" 
                    value={activeResume.education[0]?.school || ""}
                    onChange={(e) => {
                      const updatedEdu = [...activeResume.education];
                      if (updatedEdu[0]) updatedEdu[0].school = e.target.value;
                      setActiveResume({ ...activeResume, education: updatedEdu });
                    }}
                    className="w-full p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border dark:border-slate-800"
                    placeholder="State University of Architecture"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs uppercase font-extrabold opacity-60">Language Localization</label>
                  <select 
                    id="gen-language-select"
                    value={activeResume.language}
                    onChange={(e) => setActiveResume({ ...activeResume, language: e.target.value as any })}
                    className="w-full p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border dark:border-slate-800 font-sans"
                  >
                    {LANGUAGES.map(lang => (
                      <option key={lang.code} value={lang.code}>{lang.name} ({lang.native})</option>
                    ))}
                  </select>
                </div>

                <button 
                  id="ai-generate-submit-btn"
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-3xs mt-2 flex items-center justify-center gap-1.5 shadow"
                >
                  <Sparkles size={11} /> Generate & Formulate Content
                </button>
              </form>
            </div>
          )}

          {/* ==================================================== */}
          {/* SCREEN 5: AI COVER LETTER GENERATOR PANELS */}
          {/* ==================================================== */}
          {currentScreen === "cover_letter" && (
            <div id="screen-cover-letter" className="text-left space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <button 
                  id="cover-back"
                  onClick={() => setCurrentScreen("dashboard")} 
                  className="p-1 bg-slate-100 dark:bg-slate-900 rounded-lg"
                >
                  <ArrowLeft size={12} />
                </button>
                <span className="text-xs font-black">AI Cover Letter Builder</span>
              </div>

              {!generatedLetter ? (
                <div className="space-y-3.5 text-2xs">
                  <div className="space-y-1">
                    <label className="text-4xs uppercase font-extrabold opacity-60">Company Name</label>
                    <input 
                      id="letter-company"
                      type="text" 
                      value={coverLetterInput.companyName}
                      onChange={(e) => setCoverLetterInput({ ...coverLetterInput, companyName: e.target.value })}
                      className="w-full p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border dark:border-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-4xs uppercase font-extrabold opacity-60">Target Role Title</label>
                    <input 
                      id="letter-role"
                      type="text" 
                      value={coverLetterInput.jobTitle}
                      onChange={(e) => setCoverLetterInput({ ...coverLetterInput, jobTitle: e.target.value })}
                      className="w-full p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border dark:border-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-4xs uppercase font-extrabold opacity-60">Target Job Description Keywords</label>
                    <textarea 
                      id="letter-description"
                      rows={3}
                      value={coverLetterInput.jobDescription}
                      onChange={(e) => setCoverLetterInput({ ...coverLetterInput, jobDescription: e.target.value })}
                      className="w-full p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border dark:border-slate-800"
                    ></textarea>
                  </div>
                  <button 
                    id="letter-generate-btn"
                    onClick={handleGenerateCoverLetter}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-3xs flex items-center justify-center gap-1 shadow"
                  >
                    <Sparkles size={11} fill="currentColor" /> Compose Pitch Letter
                  </button>
                </div>
              ) : (
                <div id="letter-display-container" className="space-y-3 animate-fade-in text-2xs">
                  <div className="p-3 bg-white dark:bg-slate-900 border rounded-xl max-h-[290px] overflow-y-auto leading-relaxed text-slate-700 dark:text-slate-300 relative select-text">
                    <pre className="whitespace-pre-wrap font-sans text-[10px] break-words">{generatedLetter}</pre>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      id="letter-copy-btn"
                      onClick={() => {
                        navigator.clipboard.writeText(generatedLetter);
                        setApiInfoAlert("Cover letter copied to system clipboard!");
                      }}
                      className="flex-1 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-800 dark:text-zinc-200 font-bold rounded-lg text-3xs flex items-center justify-center gap-1"
                    >
                      <Copy size={11} /> Copy Letter
                    </button>
                    <button 
                      id="letter-reset-btn"
                      onClick={() => setGeneratedLetter("")}
                      className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-3xs"
                    >
                      Compose Another
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================================================== */}
          {/* SCREEN 6: ATS EVALUATION & JOB MATCH AUDITOR */}
          {/* ==================================================== */}
          {currentScreen === "ats_analyzer" && (
            <div id="screen-ats-analyzer" className="text-left space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <button 
                  id="ats-back"
                  onClick={() => setCurrentScreen("dashboard")} 
                  className="p-1 bg-slate-100 dark:bg-slate-900 rounded-lg"
                >
                  <ArrowLeft size={12} />
                </button>
                <span className="text-xs font-black">ATS Scan Audit Matching</span>
              </div>

              {!atsResult ? (
                <div className="space-y-3.5 text-2xs">
                  <div className="bg-gradient-to-r from-emerald-500/10 to-transparent p-3 rounded-xl border border-emerald-500/20 text-2xs text-left">
                    <p className="font-bold flex items-center gap-1 text-emerald-500"><CheckCircle2 size={12} /> Match Verification Mode</p>
                    <p className="text-4xs mt-0.5 opacity-75">Compare active qualifications against raw advertisements text. We will estimate score matrices and pinpoint missing technology keywords.</p>
                  </div>
                  <div className="space-y-1">
                    <label className="text-4xs uppercase font-extrabold opacity-60">Paste Job Requirement Text</label>
                    <textarea 
                      id="ats-jobdescription-textarea"
                      rows={6}
                      value={atsJobDescription}
                      onChange={(e) => setAtsJobDescription(e.target.value)}
                      className="w-full p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border dark:border-slate-800"
                    ></textarea>
                  </div>
                  <button 
                    id="ats-evaluate-btn"
                    onClick={handleAtsEvaluation}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-3xs flex items-center justify-center gap-1 shadow"
                  >
                    <Check size={11} /> Run Audit Verification
                  </button>
                </div>
              ) : (
                <div id="ats-audit-report" className="space-y-3.5 animate-fade-in text-2xs">
                  {/* Score circle */}
                  <div className="p-4 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-around gap-2 text-left">
                    <div className="relative w-16 h-16 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-950">
                      <span className="text-sm font-black text-emerald-500">{atsResult.score || 74}%</span>
                    </div>
                    <div>
                      <p className="font-bold">ATS Score Computed</p>
                      <p className="text-3xs opacity-75 mt-0.5 leading-relaxed">
                        {atsResult.score >= 80 ? 'Highly compatible profile context.' : 'Modest compatibility. We suggest adding missing variables below.'}
                      </p>
                    </div>
                  </div>

                  {/* Missing technology keywords */}
                  {atsResult.missingKeywords && atsResult.missingKeywords.length > 0 && (
                    <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-left">
                      <p className="font-bold text-red-500 text-3xs uppercase tracking-wider flex items-center gap-1"><ShieldAlert size={11} /> Missing Core Keywords</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {atsResult.missingKeywords.map((kw: string, i: number) => (
                          <span key={i} className="text-4xs px-2 py-0.5 bg-red-500/10 text-red-400 rounded-md font-medium">{kw}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Structural Improvements recommendations list */}
                  {atsResult.improvements && atsResult.improvements.length > 0 && (
                    <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl text-left">
                      <p className="font-bold text-indigo-500 text-3xs uppercase tracking-wider flex items-center gap-1"><Sparkles size={11} /> Core Recommendations</p>
                      <ul className="list-disc pl-3.5 mt-1.5 space-y-1 text-3xs opacity-80 leading-normal">
                        {atsResult.improvements.map((imp: string, i: number) => <li key={i}>{imp}</li>)}
                      </ul>
                    </div>
                  )}

                  <button 
                    id="ats-reset-btn"
                    onClick={() => setAtsResult(null)}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-3xs"
                  >
                    Run Another Audit
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==================================================== */}
          {/* SCREEN 7: LEGACY RESUME SCANNER */}
          {/* ==================================================== */}
          {currentScreen === "scanner" && (
            <div id="screen-scanner" className="text-left space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <button 
                  id="scanner-back"
                  onClick={() => setCurrentScreen("dashboard")} 
                  className="p-1 bg-slate-100 dark:bg-slate-900 rounded-lg"
                >
                  <ArrowLeft size={12} />
                </button>
                <span className="text-xs font-black">Legacy CV Scanner Parser</span>
              </div>

              <div className="space-y-3.5 text-2xs">
                <div className="bg-gradient-to-r from-sky-500/10 to-transparent p-3 rounded-xl border border-sky-500/20 text-2xs text-left">
                  <p className="font-bold flex items-center gap-1 text-sky-500"><RefreshCw size={12} className="animate-spin" /> Auto-Extraction Engine</p>
                  <p className="text-4xs mt-0.5 opacity-75">Paste old text outlines or plain draft files. Gemini will extract name, credentials, education history, and reload matching profiles instantly.</p>
                </div>
                <div className="space-y-1">
                  <label className="text-4xs uppercase font-extrabold opacity-60">Paste legacy CV string below</label>
                  <textarea 
                    id="scanner-rawtext-textarea"
                    rows={8}
                    value={rawOldCvText}
                    onChange={(e) => setRawOldCvText(e.target.value)}
                    className="w-full p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border dark:border-slate-800"
                  ></textarea>
                </div>
                <button 
                  id="scanner-perform-btn"
                  onClick={handleScannerTrigger}
                  className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-3xs flex items-center justify-center gap-1 shadow"
                >
                  <RefreshCw size={11} /> Extract and Overwrite active sheet
                </button>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* SCREEN 8: LINKEDIN PORTFOLIO OPTIMIZER */}
          {/* ==================================================== */}
          {currentScreen === "linkedin" && (
            <div id="screen-linkedin" className="text-left space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <button 
                  id="linkedin-back"
                  onClick={() => setCurrentScreen("dashboard")} 
                  className="p-1 bg-slate-100 dark:bg-slate-900 rounded-lg"
                >
                  <ArrowLeft size={12} />
                </button>
                <span className="text-xs font-black">LinkedIn Profile Optimizer</span>
              </div>

              {linkedInResult ? (
                <div id="linkedin-results-panel" className="space-y-4 animate-fade-in text-2xs">
                  {/* Headlines array list */}
                  <div className="p-3 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-left space-y-2">
                    <p className="font-bold text-violet-500 uppercase tracking-widest text-3xs">Search Optimized Headlines</p>
                    {linkedInResult.headlines?.map((headline: string, i: number) => (
                      <div id={`headline-choice-${i}`} key={i} className="p-2 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-lg text-3xs font-medium text-slate-700 dark:text-slate-300 relative select-text leading-relaxed">
                        {headline}
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(headline);
                            setApiInfoAlert("Headline copied to clipboard!");
                          }}
                          className="absolute right-2 top-2 text-slate-400 hover:text-indigo-500"
                          title="Copy text"
                        >
                          <Copy size={9} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* LinkedIn About Me block */}
                  {linkedInResult.aboutSnippet && (
                    <div className="p-3 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-left space-y-2">
                      <p className="font-bold text-violet-500 uppercase tracking-widest text-3xs">LinkedIn "About Me" Bio</p>
                      <div className="p-2.5 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-lg text-3xs leading-relaxed text-slate-600 dark:text-zinc-300 relative select-text">
                        <pre className="whitespace-pre-wrap font-sans text-3xs break-all">{linkedInResult.aboutSnippet}</pre>
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(linkedInResult.aboutSnippet);
                            setApiInfoAlert("Bio copied to clipboard!");
                          }}
                          className="absolute right-2 top-2 text-slate-400 hover:text-indigo-500"
                        >
                          <Copy size={9} />
                        </button>
                      </div>
                    </div>
                  )}

                  <button 
                    id="linkedin-rekick-btn"
                    onClick={handleLinkedInOptimizer}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-3xs"
                  >
                    Re-Optimize Profile
                  </button>
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-xs text-slate-400">Reviewing resume assets...</p>
                </div>
              )}
            </div>
          )}

          {/* ==================================================== */}
          {/* SCREEN 9: MOCK INTERVIEW QUESTIONS */}
          {/* ==================================================== */}
          {currentScreen === "interview" && (
            <div id="screen-interview" className="text-left space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <button 
                  id="interview-back"
                  onClick={() => setCurrentScreen("dashboard")} 
                  className="p-1 bg-slate-100 dark:bg-slate-900 rounded-lg"
                >
                  <ArrowLeft size={12} />
                </button>
                <span className="text-xs font-black">AI Mock Interview Prep</span>
              </div>

              {interviewQuestions.length > 0 ? (
                <div id="interview-question-list" className="space-y-3 animate-fade-in text-2xs">
                  <div className="bg-gradient-to-r from-pink-500/15 to-transparent p-2.5 rounded-xl border border-pink-500/10 text-3xs">
                    <p className="font-bold">STAR Framework Preparer</p>
                    <p className="mt-0.5 opacity-80 leading-normal">Tailored explicitly based on your summary. Prepare response templates highlighting measurable outcomes.</p>
                  </div>

                  {interviewQuestions.map((item, idx) => (
                    <div id={`interview-item-${idx}`} key={idx} className="p-3 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-1.5 text-left">
                      <div className="flex justify-between items-baseline">
                        <span className="text-[10px] font-bold text-pink-500 uppercase tracking-widest">{item.type} Scenario</span>
                        <span className="text-3xs text-slate-400">Question #{idx+1}</span>
                      </div>
                      <p className="font-extrabold text-xs text-slate-900 dark:text-white leading-normal select-text">"{item.question}"</p>
                      
                      <div className="p-2 bg-white dark:bg-slate-950 rounded-lg text-3xs text-slate-600 dark:text-zinc-300 italic leading-relaxed select-text">
                        <span className="font-bold text-slate-700 dark:text-zinc-200 block mb-0.5 font-sans">Strategic tip:</span>
                        {item.tip}
                      </div>
                    </div>
                  ))}

                  <button 
                    id="interview-refresh-btn"
                    onClick={handleInterviewQuestionsTrigger}
                    className="w-full py-2 bg-indigo-600 text-white font-bold rounded-lg text-3xs flex items-center justify-center gap-1"
                  >
                    <RefreshCw size={11} /> Refresh Prep Questions
                  </button>
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-xs text-slate-400">Assembling mock behavioural prompts...</p>
                </div>
              )}
            </div>
          )}

          {/* ==================================================== */}
          {/* SCREEN 10: PREMIUM SUBSCRIPTION PAYWALL */}
          {/* ==================================================== */}
          {currentScreen === "pricing" && (
            <div id="screen-pricing" className="text-center space-y-4">
              <div className="flex items-center gap-2 mb-1 text-left">
                <button 
                  id="pricing-back"
                  onClick={() => setCurrentScreen("dashboard")} 
                  className="p-1 bg-slate-100 dark:bg-slate-900 rounded-lg"
                >
                  <ArrowLeft size={12} />
                </button>
                <span className="text-xs font-black">Choose CVCraft Premium Tier</span>
              </div>

              <div className="bg-gradient-to-tr from-amber-500/20 via-pink-500/10 to-transparent p-5 rounded-2xl border border-amber-500/25 relative overflow-hidden">
                <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-amber-500 text-slate-950 font-black text-4xs px-1.5 py-0.5 rounded-4xs">
                  <Star size={7} fill="currentColor" /> MOST POPULAR
                </div>
                
                <h3 className="text-sm font-black text-slate-900 dark:text-white mt-1">Unlimited Pro Architect</h3>
                <p className="text-3xs opacity-80 mt-1">Multiply your match statistics and land executive mandates.</p>
                
                <div className="my-4">
                  <span className="text-2xl font-black">$9.99</span>
                  <span className="text-3xs opacity-60"> / monthly tier</span>
                </div>

                <ul className="text-left space-y-2 text-3xs border-t border-slate-200 dark:border-slate-800 pt-4 max-w-xs mx-auto">
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-amber-500 shrink-0" /> <span>Real-time Unlimited Gemini generation</span></li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-amber-500 shrink-0" /> <span>Unlock Modern, Corporate & Creative options</span></li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-amber-500 shrink-0" /> <span>Unlimited Match scanner metrics check</span></li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-amber-500 shrink-0" /> <span>Ad-free multi-language localized support</span></li>
                </ul>

                <button 
                  id="pricing-upgrade-simulation"
                  onClick={() => {
                    setUserProfile({
                      ...userProfile,
                      isPremium: true,
                      subscriptionPlan: "Premium"
                    });
                    setApiInfoAlert("Subscription upgraded via RevenueCat sandbox simulation! Real premium templates are now fully unlocked.");
                    setCurrentScreen("dashboard");
                  }}
                  className="w-full mt-5 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-slate-950 font-black py-2.5 rounded-xl text-2xs shadow shadow-amber-500/20"
                >
                  Activate Simulator Upgrade
                </button>
              </div>

              <p className="text-[9px] opacity-45 leading-relaxed">Cancel anytime in system setting settings. Connected securely via simulated Stripe hooks.</p>
            </div>
          )}

          {/* ==================================================== */}
          {/* SCREEN 11: ADMIN PANEL REALTIME ANALYTICS */}
          {/* ==================================================== */}
          {currentScreen === "admin" && (
            <div id="screen-admin" className="text-left space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <button 
                  id="admin-back"
                  onClick={() => setCurrentScreen("dashboard")} 
                  className="p-1 bg-slate-100 dark:bg-slate-900 rounded-lg"
                >
                  <ArrowLeft size={12} />
                </button>
                <span className="text-xs font-black">Admin telemetry Monitor</span>
              </div>

              <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-3 rounded-xl space-y-2 text-2xs">
                <div className="flex justify-between border-b dark:border-slate-800 pb-1.5">
                  <span className="opacity-60 uppercase font-bold text-[10px]">Active users index</span>
                  <span className="font-mono font-bold text-indigo-500">1,482 simulated</span>
                </div>
                <div className="flex justify-between border-b dark:border-slate-800 pb-1.5">
                  <span className="opacity-60 uppercase font-bold text-[10px]">Total created CVs</span>
                  <span className="font-mono font-bold text-emerald-500">22,349 files</span>
                </div>
                <div className="flex justify-between border-b dark:border-slate-800 pb-1.5">
                  <span className="opacity-60 uppercase font-bold text-[10px]">Monthly Sub rate</span>
                  <span className="font-mono font-bold text-amber-500">42.5% upgrade rate</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-60 uppercase font-bold text-[10px]">AI Tokens Consumed</span>
                  <span className="font-mono font-bold text-pink-500">247K cumulative</span>
                </div>
              </div>

              <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl space-y-1.5 text-2xs text-left">
                <p className="font-bold text-indigo-400">Model Deployment Configurations</p>
                <p className="text-[10px] text-slate-300 leading-normal">
                  Our server parses all endpoints through <code className="font-mono p-1 bg-slate-900 text-pink-400 rounded">gemini-3.5-flash</code> for lightning fast response times and low request latency.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Dynamic Navigation Tab Bar for main workspace screens */}
        {currentScreen !== "onboarding" && currentScreen !== "auth" && (
          <div id="smartphone-navbar" className="h-14 border-t border-slate-200 dark:border-slate-900 flex justify-around items-center px-2 select-none z-40 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md">
            <button 
              id="nav-tab-dashboard"
              onClick={() => setCurrentScreen("dashboard")}
              className={`flex flex-col items-center gap-0.5 text-2xs font-extrabold ${currentScreen === 'dashboard' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}
            >
              <Layout size={15} />
              <span>Vault</span>
            </button>
            <button 
              id="nav-tab-templates"
              onClick={() => setCurrentScreen("ai_generator")}
              className={`flex flex-col items-center gap-0.5 text-2xs font-extrabold ${currentScreen === 'ai_generator' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}
            >
              <Sparkles size={15} />
              <span>AI Build</span>
            </button>
            <button 
              id="nav-tab-scanner"
              onClick={() => setCurrentScreen("scanner")}
              className={`flex flex-col items-center gap-0.5 text-2xs font-extrabold ${currentScreen === 'scanner' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}
            >
              <RefreshCw size={15} />
              <span>Scan</span>
            </button>
            <button 
              id="nav-tab-premium"
              onClick={() => setCurrentScreen("pricing")}
              className={`flex flex-col items-center gap-0.5 text-2xs font-extrabold ${currentScreen === 'pricing' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}
            >
              <DollarSign size={15} />
              <span>Premium</span>
            </button>
          </div>
        )}

        {/* Simulated iOS Home Indicator swipe line */}
        <div id="ios-home-indicator" className="h-5 flex items-center justify-center select-none z-40">
          <div className="w-28 h-1 bg-slate-400/50 dark:bg-slate-800/80 rounded-full"></div>
        </div>

      </div>
    </div>
  );
}
