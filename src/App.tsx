import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import MobileSimulator from "./components/MobileSimulator";
import ResumeDocument from "./components/ResumeDocument";
import { ResumeData, JobApplication } from "./types";
import { RESUME_TEMPLATES, COLORS, FONTS } from "./data";
import { 
  Sparkles, Download, Printer, Share2, QrCode, Monitor, Laptop, 
  Settings, HelpCircle, FileText, Check, Layout, Palette, Type,
  RotateCcw, Sliders, Moon, Sun, Star, ExternalLink, HardDrive, Eye
} from "lucide-react";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  // Default initial blank/fresh resume templates
  const initialResume: ResumeData = {
    id: "init-doc",
    title: "Primary Executive CV",
    fullName: "Alex Rivera",
    email: "alex.rivera@edu.org",
    phone: "+1 (555) 432-1002",
    location: "Austin, TX",
    website: "github.com/alexrivera",
    jobTitle: "Junior Software Engineer Intern",
    summary: "Enthusiastic Computer Science student with solid foundations in algorithmic systems, user interface strategies, and databases. Seeking a role to apply quick learning protocols.",
    skills: ["ReactJS", "TypeScript", "Node.js", "Express", "REST APIs", "Tailwind CSS"],
    education: [
      {
        id: "edu-init-1",
        school: "Texas State University",
        degree: "B.S. Computer Science",
        startDate: "2023",
        endDate: "Expected 2027",
        description: "Focusing on Software Architecture & Data Pipelines."
      }
    ],
    experience: [
      {
        id: "exp-init-1",
        company: "University Software Hub",
        position: "Technical Peer Tutor",
        startDate: "2024-09",
        endDate: "Present",
        description: "Debugged database states and client components.",
        bulletPoints: [
          "Contributed crucial bug fixes to student operations platforms.",
          "Tutored fellow learners on object-oriented structures."
        ]
      }
    ],
    achievements: [
      "Secured 2nd place in Annual CodeFest out of 100+ competitors.",
      "Dean's Honor Roll placement."
    ],
    templateId: "modern",
    themeColor: "#4338ca",
    fontFamily: "font-sans",
    language: "en"
  };

  const [activeResume, setActiveResume] = useState<ResumeData>(initialResume);
  const [savedResumes, setSavedResumes] = useState<ResumeData[]>([initialResume]);

  // App tracking
  const [applications, setApplications] = useState<JobApplication[]>([
    { id: "app-1", company: "Google Cloud", role: "Cloud Solutions Specialist", status: "Interview", date: "2026-05-24" },
    { id: "app-2", company: "Local Dev Corp", role: "Front-end Associate", status: "Applied", date: "2026-05-26" }
  ]);

  // User Profile representation
  const [userProfile, setUserProfile] = useState({
    email: "applicant_demo@cvcraft.ai",
    fullName: "ALEX RIVERA",
    isPremium: false,
    subscriptionPlan: "Free"
  });

  // Load and recover from localStorage autosave registries
  useEffect(() => {
    const savedCv = localStorage.getItem("cvcraft_active_cv");
    const savedVault = localStorage.getItem("cvcraft_saved_vault");
    const savedTracker = localStorage.getItem("cvcraft_tracker");
    const savedProfile = localStorage.getItem("cvcraft_profile");

    if (savedCv) setActiveResume(JSON.parse(savedCv));
    if (savedVault) setSavedResumes(JSON.parse(savedVault));
    if (savedTracker) setApplications(JSON.parse(savedTracker));
    if (savedProfile) setUserProfile(JSON.parse(savedProfile));
  }, []);

  // Sync / Real-time Auto-save trigger
  useEffect(() => {
    localStorage.setItem("cvcraft_active_cv", JSON.stringify(activeResume));
    localStorage.setItem("cvcraft_saved_vault", JSON.stringify(savedResumes));
    localStorage.setItem("cvcraft_tracker", JSON.stringify(applications));
    localStorage.setItem("cvcraft_profile", JSON.stringify(userProfile));
  }, [activeResume, savedResumes, applications, userProfile]);

  // Handle native browser print trigger (highly styled for clean vector PDF outputs)
  const handlePrintTrigger = () => {
    window.print();
  };

  // Switch template
  const handleTemplateSelect = (templateId: string) => {
    const updated = { ...activeResume, templateId };
    setActiveResume(updated);
    setSavedResumes(savedResumes.map(r => r.id === activeResume.id ? updated : r));
  };

  // Switch Color Theme
  const handleColorSelect = (hex: string) => {
    const updated = { ...activeResume, themeColor: hex };
    setActiveResume(updated);
    setSavedResumes(savedResumes.map(r => r.id === activeResume.id ? updated : r));
  };

  // Switch Font Family
  const handleFontSelect = (fontId: string) => {
    const updated = { ...activeResume, fontFamily: fontId };
    setActiveResume(updated);
    setSavedResumes(savedResumes.map(r => r.id === activeResume.id ? updated : r));
  };

  return (
    <div id="app-root-container" className="min-h-screen flex flex-col bg-[#09090b] text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-white">
      
      {/* HEADER SECTION - HIDDEN IN PRINT MODE - SLEEK INTERFACE */}
      <header id="app-workspace-header" className="print:hidden h-16 border-b border-zinc-800 bg-zinc-900/40 backdrop-blur-md px-8 flex items-center justify-between z-40 sticky top-0 shrink-0">
        <div className="flex items-center gap-3">
          {/* Stunning Indigo/Fuchsia Gradient Tech Logo from Sleek design */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1">
              CVCraft <span className="text-indigo-400">AI Studio</span>
            </span>
            <span className="text-[8px] uppercase tracking-widest bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded font-bold">Premium Workspace</span>
          </div>
        </div>

        {/* Top Control bar tools */}
        <div className="flex items-center gap-6">
          {/* Autosave notice Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 text-[9px] text-zinc-400 font-mono tracking-tight bg-zinc-900/40 border border-zinc-800 px-2.5 py-1 rounded-lg">
            <HardDrive size={11} className="text-emerald-400 animate-pulse" />
            <span>REAL-TIME AUTOSAVE OPERATIONAL</span>
          </div>

          <button 
            id="topbar-print-button"
            onClick={handlePrintTrigger}
            className="bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-extrabold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all shadow-lg shadow-indigo-500/25"
          >
            <Printer size={13} />
            <span>Export to A4 PDF</span>
          </button>

          {/* Premium profile block exactly from the Sleek Design HTML */}
          <div className="hidden md:flex items-center gap-3 pl-6 border-l border-zinc-800">
            <div className="text-right">
              <p className="text-xs font-semibold text-zinc-100">{userProfile.fullName || "Sarah Jenkins"}</p>
              <p className="text-[10px] text-emerald-400 font-medium">Premium Plan</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-bold text-zinc-100">
              {userProfile.fullName ? userProfile.fullName.substring(0, 2).toUpperCase() : "SJ"}
            </div>
          </div>
        </div>
      </header>

      {/* CORE WORKSPACE GRID */}
      <main id="app-workspace-body" className="flex-grow flex flex-col lg:flex-row p-6 gap-6 justify-center items-start max-w-7xl w-full mx-auto">
        
        {/* LEFT COLUMN: THE MOBILE SHELL SIMULATOR */}
        <section id="column-mobile-simulator" className="print:hidden w-full lg:w-fit flex flex-col items-center shrink-0">
          <div className="text-left self-stretch pl-4 mb-2.5">
            <h2 className="text-2xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-1"><Sparkles size={11} className="text-indigo-400" /> Mobile Control Center</h2>
            <p className="text-[10px] text-zinc-400 mt-0.5 max-w-[340px]">Formulate and analyze optimized resume items continuously inside the viewport.</p>
          </div>
          <MobileSimulator 
            activeResume={activeResume}
            setActiveResume={(res) => {
              setActiveResume(res);
              setSavedResumes(savedResumes.map(r => r.id === res.id ? res : r));
            }}
            savedResumes={savedResumes}
            setSavedResumes={setSavedResumes}
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            applications={applications}
            setApplications={setApplications}
            darkMode={true}
          />
        </section>

        {/* RIGHT COLUMN: THE HIGH-FIDELITY LIVE DOCUMENT SHEET PREVIEW */}
        <section id="column-sheet-preview" className="flex-1 w-full flex flex-col gap-5 print:p-0">
          
          {/* Action Tools Header - Hidden in Print View */}
          <div id="sheet-controls-bar" className="print:hidden bg-zinc-900/60 border border-zinc-800 p-5 rounded-2xl space-y-4 text-left backdrop-blur-md">
            <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1 text-zinc-200"><Sliders size={13} className="text-indigo-400" /> A4 Live Canvas Customization Hub</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Template selection list */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-zinc-400 flex items-center gap-1"><Layout size={11} className="text-indigo-400" /> Selected Template Layout</label>
                <div className="grid grid-cols-2 gap-1.5 text-2xs">
                  {RESUME_TEMPLATES.map((tmpl) => (
                    <button 
                      id={`template-opt-${tmpl.id}`}
                      key={tmpl.id}
                      onClick={() => handleTemplateSelect(tmpl.id)}
                      className={`py-2 px-1.5 rounded-xl text-[10px] truncate text-center font-bold border transition-all ${activeResume.templateId === tmpl.id ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' : 'bg-zinc-950 border-zinc-805 text-zinc-400 hover:text-white hover:border-zinc-700'}`}
                      title={tmpl.description}
                    >
                      {tmpl.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme colors palette circles list */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-zinc-400 flex items-center gap-1"><Palette size={11} className="text-indigo-400" /> Document Color Palette</label>
                <div className="flex flex-wrap gap-2.5 pt-1.5">
                  {COLORS.map((col) => (
                    <button 
                      id={`color-opt-${col.id}`}
                      key={col.id}
                      onClick={() => handleColorSelect(col.hex)}
                      className="w-7 h-7 rounded-full flex items-center justify-center shadow-md transition-transform hover:scale-110 relative border border-white/10"
                      style={{ backgroundColor: col.hex }}
                      title={`Apply color theme ${col.id}`}
                    >
                      {activeResume.themeColor === col.hex && (
                        <Check size={12} className="text-white drop-shadow font-black" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fonts family selection lists */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-zinc-400 flex items-center gap-1"><Type size={11} className="text-indigo-400" /> Document Typography</label>
                <div className="space-y-1.5">
                  {FONTS.map((font) => (
                    <button
                      id={`font-opt-${font.id}`}
                      key={font.id}
                      onClick={() => handleFontSelect(font.id)}
                      className={`w-full text-left py-1.5 px-3 rounded-lg text-2xs truncate font-medium flex justify-between items-center border transition-all ${activeResume.fontFamily === font.id ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-750'}`}
                    >
                      <span className={font.className}>{font.name}</span>
                      {activeResume.fontFamily === font.id && <Check size={11} className="text-indigo-400" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick-Action Sheet Options Row */}
            <div className="flex flex-wrap gap-2.5 pt-3 border-t border-zinc-800">
              <button 
                id="sheet-print-btn"
                onClick={handlePrintTrigger}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
              >
                <Printer size={14} /> Realize Vector Print PDF
              </button>

              <button 
                id="sheet-share-btn"
                onClick={() => setShowQrModal(true)}
                className="py-2.5 px-5 bg-zinc-800 hover:bg-zinc-750 border border-zinc-700 rounded-xl text-xs text-zinc-200 font-bold flex items-center justify-center gap-2 transition-colors"
                title="Display QR code sharing dialogue"
              >
                <Share2 size={14} /> Obtain QR Share
              </button>
            </div>
          </div>

          {/* Active Live physical Sheet preview frame container */}
          <div id="physical-printable-board" className="flex justify-center items-start print:p-0">
            <ResumeDocument 
              data={activeResume}
            />
          </div>
        </section>

      </main>

      {/* FOOTER SECTION - HIDDEN IN PRINT MODE */}
      <footer id="app-workspace-footer" className="print:hidden h-14 border-t border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 px-6 flex items-center justify-between text-4xs opacity-50 z-20">
        <div>© 2026 CVCraft AI • Dynamic Mobile Resume Architect Framework</div>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Privacy Guidelines</a>
          <a href="#" className="hover:underline">Cloud Sandbox Stats</a>
        </div>
      </footer>

      {/* DETAILED DIALOGUE POPUPS (QR MODAL) - HIDDEN IN PRINT VIEW */}
      <AnimatePresence>
        {showQrModal && (
          <motion.div 
            id="qr-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4 print:hidden"
            onClick={() => setShowQrModal(false)}
          >
            <motion.div 
              id="qr-modal-card"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className={`p-6 rounded-3xl max-w-sm w-full text-center relative ${darkMode ? 'bg-slate-900' : 'bg-white'}`}
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="text-sm font-black">Scan Resume QR Code</h4>
              <p className="text-3xs opacity-75 mt-1 leading-relaxed">Let recruiters scan this barcode to view your resume live in any smartphone browser!</p>
              
              <div className="my-5 p-4 bg-white rounded-2xl w-fit mx-auto border shadow-sm">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https://cvcraft.ai/ngabo&color=12-23-42" className="w-36 h-36 object-contain" referrerPolicy="no-referrer" alt="Simulated CV QR Link" />
              </div>

              <div className="p-2.5 bg-slate-100 dark:bg-slate-950 rounded-xl flex items-center justify-between gap-1.5 text-2xs mb-4">
                <span className="truncate opacity-75 select-text font-mono text-3xs">https://cvcraft.ai/vault/resume-{activeResume.id}</span>
                <button 
                  id="link-copy-btn"
                  onClick={() => {
                    navigator.clipboard.writeText(`https://cvcraft.ai/vault/resume-${activeResume.id}`);
                    alert("Sharing URL copied!");
                  }} 
                  className="bg-indigo-600 text-white font-bold text-4xs px-2 py-1 rounded"
                >
                  Copy URL
                </button>
              </div>

              <button 
                id="qr-close-btn"
                onClick={() => setShowQrModal(false)}
                className="w-full py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-700 dark:text-zinc-200 font-bold rounded-xl text-3xs"
              >
                Close Dialog
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
