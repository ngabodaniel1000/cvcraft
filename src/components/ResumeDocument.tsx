import { ResumeData } from "../types";
import { FONTS } from "../data";
import { Mail, Phone, MapPin, Globe, Award, Briefcase, GraduationCap, Sparkles } from "lucide-react";

interface ResumeDocumentProps {
  data: ResumeData;
  customColor?: string;
  customFont?: string;
}

export default function ResumeDocument({ data, customColor, customFont }: ResumeDocumentProps) {
  const themeColor = customColor || data.themeColor || "#4338ca";
  const fontFamilyObj = FONTS.find(f => f.id === (customFont || data.fontFamily)) || FONTS[0];
  const appliedFontClass = fontFamilyObj.className;

  // Active labels based on language
  const labels: Record<string, any> = {
    en: {
      experience: "Work Experience",
      education: "Education History",
      skills: "Key Skills",
      achievements: "Key Achievements & Honors",
      summary: "Executive Summary"
    },
    fr: {
      experience: "Expérience Professionnelle",
      education: "Formation & Éducation",
      skills: "Compétences Clés",
      achievements: "Réalisations & Distinctions",
      summary: "Résumé Professionnel"
    },
    sw: {
      experience: "Uzoefu wa Kazi",
      education: "Historia ya Elimu",
      skills: "Ujuzi Muhimu",
      achievements: "Mafanikio na Tuzo",
      summary: "Muhtasari wa Kitaalamu"
    },
    rw: {
      experience: "Uburambe mu Kazi",
      education: "Amashuri Nyize",
      skills: "Ubumenyi n'Ibikoresho",
      achievements: "Ibyagezweho n'Impamyabumenyi",
      summary: "Incamake y'Umwirondoro"
    }
  };

  const selectedLabels = labels[data.language] || labels.en;

  // Helper for inline styles
  const textStyle = { color: themeColor };
  const bgStyle = { backgroundColor: themeColor };
  const borderStyle = { borderColor: themeColor };

  // ==========================================
  // TEMPLATE 1: MODERN PROFESSIONAL
  // ==========================================
  const renderModern = () => (
    <div id="modern-template-root" className="grid grid-cols-12 gap-0 min-h-full h-full text-slate-800 bg-white">
      {/* Header Banner */}
      <div id="modern-header" className="col-span-12 p-8 text-white flex flex-col justify-between" style={bgStyle}>
        <div>
          <h1 id="modern-name" className="text-3xl font-bold tracking-tight uppercase">{data.fullName || "Your Full Name"}</h1>
          <p id="modern-title" className="text-lg opacity-90 mt-1 font-medium tracking-wide">{data.jobTitle || "Job Title / Specialization"}</p>
        </div>
        <div id="modern-contact" className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4 text-xs opacity-90 border-t border-white/20 pt-3">
          {data.email && <span className="flex items-center gap-1"><Mail size={12} /> {data.email}</span>}
          {data.phone && <span className="flex items-center gap-1"><Phone size={12} /> {data.phone}</span>}
          {data.location && <span className="flex items-center gap-1"><MapPin size={12} /> {data.location}</span>}
          {data.website && <span className="flex items-center gap-1"><Globe size={12} /> {data.website}</span>}
        </div>
      </div>

      {/* Main Grid split */}
      <div id="modern-sidebar" className="col-span-4 bg-slate-50 p-6 border-r border-slate-100 flex flex-col gap-6">
        {/* Core Skills */}
        <div id="modern-skills-section">
          <h3 id="modern-skills-header" className="text-sm font-bold uppercase tracking-wider mb-3 text-slate-700 pb-1 border-b border-slate-200">
            {selectedLabels.skills}
          </h3>
          <div id="modern-skills-list" className="flex flex-wrap gap-1.5">
            {data.skills && data.skills.length > 0 ? (
              data.skills.map((skill, index) => (
                <span
                  id={`modern-skill-${index}`}
                  key={index}
                  className="text-2xs px-2.5 py-1 rounded bg-white border border-slate-200 shadow-3xs font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-2xs text-slate-400 italic">No skills entered</p>
            )}
          </div>
        </div>

        {/* Dynamic Achievements */}
        {data.achievements && data.achievements.length > 0 && (
          <div id="modern-achievements-section">
            <h3 id="modern-achievements-header" className="text-sm font-bold uppercase tracking-wider mb-3 text-slate-700 pb-1 border-b border-slate-200">
              {selectedLabels.achievements}
            </h3>
            <ul id="modern-achievements-list" className="space-y-2">
              {data.achievements.map((ach, index) => (
                <li id={`modern-ach-${index}`} key={index} className="text-xs text-slate-600 flex gap-1.5 leading-relaxed">
                  <span className="text-lg leading-3" style={textStyle}>•</span>
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Main Body */}
      <div id="modern-body" className="col-span-8 p-6 flex flex-col gap-6">
        {/* Summary */}
        {data.summary && (
          <div id="modern-summary-section">
            <h3 id="modern-summary-header" className="text-sm font-bold uppercase tracking-wider mb-2" style={textStyle}>
              {selectedLabels.summary}
            </h3>
            <p id="modern-summary-text" className="text-xs text-slate-600 leading-relaxed text-justify">
              {data.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        <div id="modern-exp-section">
          <h3 id="modern-exp-header" className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b border-slate-100" style={textStyle}>
            {selectedLabels.experience}
          </h3>
          <div id="modern-exp-list" className="space-y-4">
            {data.experience && data.experience.length > 0 ? (
              data.experience.map((exp) => (
                <div id={`modern-exp-item-${exp.id}`} key={exp.id} className="text-xs">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>{exp.position}</span>
                    <span className="font-medium text-slate-500 text-2xs">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <div className="text-2xs font-semibold text-slate-500 mb-1.5" style={textStyle}>{exp.company}</div>
                  {exp.description && <p className="text-slate-600 text-2xs mb-1.5 italic leading-relaxed">{exp.description}</p>}
                  {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                    <ul className="list-disc pl-4 space-y-1 text-2xs text-slate-600">
                      {exp.bulletPoints.map((bp, i) => <li key={i} className="leading-relaxed">{bp}</li>)}
                    </ul>
                  )}
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic">No experience added yet</p>
            )}
          </div>
        </div>

        {/* Education */}
        <div id="modern-edu-section">
          <h3 id="modern-edu-header" className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b border-slate-100" style={textStyle}>
            {selectedLabels.education}
          </h3>
          <div id="modern-edu-list" className="space-y-3">
            {data.education && data.education.length > 0 ? (
              data.education.map((edu) => (
                <div id={`modern-edu-item-${edu.id}`} key={edu.id} className="text-xs">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>{edu.degree}</span>
                    <span className="font-medium text-slate-500 text-2xs">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <div className="text-2xs font-semibold text-slate-600 mb-1">{edu.school}</div>
                  {edu.description && <p className="text-slate-500 text-2xs leading-relaxed">{edu.description}</p>}
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic">No education history added yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // ==========================================
  // TEMPLATE 2: CORPORATE EXECUTIVE
  // ==========================================
  const renderCorporate = () => (
    <div id="corporate-template-root" className="p-8 text-slate-800 bg-white min-h-full h-full flex flex-col gap-5">
      {/* Centered Classic Header */}
      <div id="corporate-header" className="text-center border-b-2 pb-4" style={borderStyle}>
        <h1 id="corporate-name" className="text-2xl font-bold tracking-wider text-slate-900 uppercase">{data.fullName || "Your Full Name"}</h1>
        <p id="corporate-title" className="text-sm font-medium tracking-widest uppercase mt-1" style={textStyle}>{data.jobTitle || "Job Title / Specialization"}</p>
        
        {/* Contact Strip */}
        <div id="corporate-contact" className="flex flex-wrap justify-center gap-x-5 gap-y-1 mt-3 text-xs text-slate-600">
          {data.email && <span className="flex items-center gap-1"><Mail size={11} /> {data.email}</span>}
          {data.phone && <span className="flex items-center gap-1"><Phone size={11} /> {data.phone}</span>}
          {data.location && <span className="flex items-center gap-1"><MapPin size={11} /> {data.location}</span>}
          {data.website && <span className="flex items-center gap-1"><Globe size={11} /> {data.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div id="corporate-summary-section">
          <h3 id="corporate-summary-header" className="text-xs font-bold uppercase tracking-widest mb-1.5 border-b pb-1 text-slate-800" style={borderStyle}>
            {selectedLabels.summary}
          </h3>
          <p id="corporate-summary-text" className="text-xs text-slate-600 leading-relaxed text-justify">
            {data.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      <div id="corporate-exp-section">
        <h3 id="corporate-exp-header" className="text-xs font-bold uppercase tracking-widest mb-2 border-b pb-1 text-slate-800" style={borderStyle}>
          {selectedLabels.experience}
        </h3>
        <div id="corporate-exp-list" className="space-y-4">
          {data.experience && data.experience.length > 0 ? (
            data.experience.map((exp) => (
              <div id={`corporate-exp-item-${exp.id}`} key={exp.id} className="text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{exp.position}</span>
                  <span className="text-2xs font-medium text-slate-500">{exp.startDate} – {exp.endDate}</span>
                </div>
                <div className="text-2xs font-semibold mb-1 text-slate-600 uppercase tracking-wider">{exp.company}</div>
                {exp.description && <p className="text-slate-500 text-2xs mb-1.5 italic leading-relaxed">{exp.description}</p>}
                {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                  <ul className="list-disc pl-4 space-y-1 text-2xs text-slate-600">
                    {exp.bulletPoints.map((bp, i) => <li key={i} className="leading-relaxed">{bp}</li>)}
                  </ul>
                )}
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-400 italic">No experience added yet</p>
          )}
        </div>
      </div>

      {/* Education */}
      <div id="corporate-edu-section">
        <h3 id="corporate-edu-header" className="text-xs font-bold uppercase tracking-widest mb-2 border-b pb-1 text-slate-800" style={borderStyle}>
          {selectedLabels.education}
        </h3>
        <div id="corporate-edu-list" className="space-y-3">
          {data.education && data.education.length > 0 ? (
            data.education.map((edu) => (
              <div id={`corporate-edu-item-${edu.id}`} key={edu.id} className="text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{edu.degree}</span>
                  <span className="text-2xs font-medium text-slate-500">{edu.startDate} – {edu.endDate}</span>
                </div>
                <div className="text-2xs text-slate-600 font-semibold">{edu.school}</div>
                {edu.description && <p className="text-slate-500 text-2xs mt-0.5 leading-relaxed">{edu.description}</p>}
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-400 italic">No education added yet</p>
          )}
        </div>
      </div>

      {/* Skills Matrix */}
      <div id="corporate-skills-section">
        <h3 id="corporate-skills-header" className="text-xs font-bold uppercase tracking-widest mb-2 border-b pb-1 text-slate-800" style={borderStyle}>
          {selectedLabels.skills}
        </h3>
        <p id="corporate-skills-text" className="text-xs text-slate-600 leading-relaxed font-mono">
          {data.skills && data.skills.length > 0 ? data.skills.join(" • ") : "No skills added yet"}
        </p>
      </div>

      {/* Achievements Roll */}
      {data.achievements && data.achievements.length > 0 && (
        <div id="corporate-achievements-section">
          <h3 id="corporate-achievements-header" className="text-xs font-bold uppercase tracking-widest mb-2 border-b pb-1 text-slate-800" style={borderStyle}>
            {selectedLabels.achievements}
          </h3>
          <ul id="corporate-achievements-list" className="list-decimal pl-4 space-y-1 text-2xs text-slate-600 leading-relaxed">
            {data.achievements.map((ach, index) => <li id={`corporate-ach-${index}`} key={index}>{ach}</li>)}
          </ul>
        </div>
      )}
    </div>
  );

  // ==========================================
  // TEMPLATE 3: CREATIVE STUDIO
  // ==========================================
  const renderCreative = () => (
    <div id="creative-template-root" className="grid grid-cols-12 gap-0 min-h-full h-full text-zinc-800 bg-white">
      {/* Aesthetic Left Column */}
      <div id="creative-left-panel" className="col-span-4 bg-zinc-900 text-zinc-100 p-6 flex flex-col gap-6">
        <div>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={bgStyle}>
            <Sparkles className="text-white" size={20} />
          </div>
          <h1 id="creative-name" className="text-2xl font-black tracking-tight uppercase leading-none">{data.fullName || "Your Name"}</h1>
          <p id="creative-title" className="text-xs tracking-wider uppercase mt-2 opacity-80 font-bold" style={textStyle}>{data.jobTitle || "Your Specialization"}</p>
        </div>

        {/* Contact Items */}
        <div id="creative-contact" className="space-y-2.5 text-2xs text-zinc-300 border-t border-zinc-800 pt-4">
          {data.email && <div className="flex items-center gap-2"><Mail size={12} style={textStyle} /> {data.email}</div>}
          {data.phone && <div className="flex items-center gap-2"><Phone size={12} style={textStyle} /> {data.phone}</div>}
          {data.location && <div className="flex items-center gap-2"><MapPin size={12} style={textStyle} /> {data.location}</div>}
          {data.website && <div className="flex items-center gap-2"><Globe size={12} style={textStyle} /> {data.website}</div>}
        </div>

        {/* Skills Tag Section */}
        <div id="creative-skills-section">
          <h3 id="creative-skills-header" className="text-xs font-extrabold uppercase tracking-widest text-zinc-400 mb-3">{selectedLabels.skills}</h3>
          <div id="creative-skills-list" className="flex flex-wrap gap-1.5">
            {data.skills?.map((skill, index) => (
              <span id={`creative-skill-${index}`} key={index} className="text-3xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Achievements Rounded List */}
        {data.achievements && data.achievements.length > 0 && (
          <div id="creative-achievements-section">
            <h3 id="creative-achievements-header" className="text-xs font-extrabold uppercase tracking-widest text-zinc-400 mb-3">{selectedLabels.achievements}</h3>
            <div id="creative-achievements-list" className="space-y-2">
              {data.achievements.map((ach, index) => (
                <div id={`creative-ach-${index}`} key={index} className="text-3xs text-zinc-300 border-l border-white/20 pl-2 leading-relaxed">
                  {ach}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Right Column */}
      <div id="creative-right-panel" className="col-span-8 p-7 flex flex-col gap-6">
        {/* Dynamic Summary Bubble */}
        {data.summary && (
          <div id="creative-summary-section" className="bg-zinc-50 p-4 rounded-xl border border-zinc-100">
            <h3 id="creative-summary-header" className="text-2xs uppercase tracking-widest font-black text-zinc-400 mb-1.5">{selectedLabels.summary}</h3>
            <p id="creative-summary-text" className="text-xs text-zinc-600 leading-relaxed text-justify italic">
              "{data.summary}"
            </p>
          </div>
        )}

        {/* Work Timeline */}
        <div id="creative-timeline-section">
          <h3 id="creative-timeline-header" className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-3 pb-1 border-b border-zinc-100">{selectedLabels.experience}</h3>
          <div id="creative-timeline-list" className="space-y-4">
            {data.experience?.map((exp, expIdx) => (
              <div id={`creative-exp-item-${exp.id}`} key={exp.id} className="relative pl-4 border-l-2" style={borderStyle}>
                <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full border border-white" style={bgStyle}></div>
                <div className="flex justify-between font-bold text-xs text-zinc-950">
                  <span>{exp.position}</span>
                  <span className="text-3xs font-medium text-zinc-400">{exp.startDate} - {exp.endDate}</span>
                </div>
                <div className="text-3xs font-extrabold tracking-wider uppercase opacity-80 mb-1" style={textStyle}>{exp.company}</div>
                {exp.description && <p className="text-zinc-500 text-3xs italic leading-normal">{exp.description}</p>}
                
                {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                  <ul className="list-none space-y-1 mt-1.5 text-3xs text-zinc-600 pl-1">
                    {exp.bulletPoints.map((bp, i) => (
                      <li key={i} className="flex gap-1">
                        <span style={textStyle}>✦</span> <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Education History */}
        <div id="creative-education-section">
          <h3 id="creative-education-header" className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-3 pb-1 border-b border-zinc-100">{selectedLabels.education}</h3>
          <div id="creative-education-list" className="space-y-3">
            {data.education?.map((edu) => (
              <div id={`creative-edu-item-${edu.id}`} key={edu.id} className="text-xs">
                <div className="flex justify-between font-bold text-zinc-950">
                  <span>{edu.degree}</span>
                  <span className="text-3xs font-medium text-zinc-400">{edu.startDate} - {edu.endDate}</span>
                </div>
                <div className="text-3xs text-zinc-500 tracking-wider font-semibold">{edu.school}</div>
                {edu.description && <p className="text-zinc-500 text-3xs truncate-2-lines mt-0.5 leading-normal">{edu.description}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ==========================================
  // TEMPLATE 4: SLEEK MINIMAL
  // ==========================================
  const renderMinimal = () => (
    <div id="minimal-template-root" className="p-10 bg-white text-slate-800 min-h-full h-full flex flex-col gap-6">
      {/* Ultra Minimal Contact Strip */}
      <div id="minimal-header" className="flex justify-between items-baseline border-b border-slate-100 pb-4">
        <div>
          <h1 id="minimal-name" className="text-xl font-light tracking-widest uppercase text-slate-900">{data.fullName || "NAME PLACEHOLDER"}</h1>
          <p id="minimal-title" className="text-3xs tracking-wider uppercase font-medium text-slate-400 mt-0.5">{data.jobTitle || "SPECIALTIES"}</p>
        </div>
        <div id="minimal-contact" className="text-right text-3xs text-slate-400 space-y-0.5 font-mono">
          {data.email && <div>{data.email}</div>}
          {data.phone && <div>{data.phone}</div>}
          {data.location && <div>{data.location}</div>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div id="minimal-summary-section" className="text-xs text-justify leading-relaxed text-slate-500 font-sans">
          {data.summary}
        </div>
      )}

      {/* Experience */}
      <div id="minimal-experience-section">
        <h3 id="minimal-experience-header" className="text-2xs font-bold uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-100 pb-1">{selectedLabels.experience}</h3>
        <div id="minimal-experience-list" className="space-y-4">
          {data.experience?.map((exp) => (
            <div id={`minimal-exp-item-${exp.id}`} key={exp.id} className="text-2xs">
              <div className="flex justify-between text-slate-900 font-medium">
                <span className="uppercase tracking-wider font-semibold">{exp.position}</span>
                <span className="text-slate-400 text-3xs font-mono">{exp.startDate} | {exp.endDate}</span>
              </div>
              <div className="text-slate-400 font-light italic text-3xs mt-0.5">{exp.company}</div>
              {exp.description && <p className="text-slate-500 text-3xs mt-1 leading-normal italic">{exp.description}</p>}
              {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                <ul className="list-disc pl-4 space-y-1 text-slate-500 text-3xs mt-1.5 leading-relaxed">
                  {exp.bulletPoints.map((bp, i) => <li key={i}>{bp}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* education */}
      <div id="minimal-education-section">
        <h3 id="minimal-education-header" className="text-2xs font-bold uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-100 pb-1">{selectedLabels.education}</h3>
        <div id="minimal-education-list" className="space-y-2">
          {data.education?.map((edu) => (
            <div id={`minimal-edu-item-${edu.id}`} key={edu.id} className="text-2xs">
              <div className="flex justify-between text-slate-900 font-medium">
                <span>{edu.degree}</span>
                <span className="text-slate-400 text-3xs font-mono">{edu.startDate} – {edu.endDate}</span>
              </div>
              <div className="text-slate-400 text-3xs">{edu.school}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills list */}
      <div id="minimal-skills-section" className="text-3xs text-slate-500 font-light flex flex-wrap gap-1 md:gap-2">
        <span className="font-semibold text-slate-400 uppercase tracking-widest pr-1">{selectedLabels.skills}:</span>
        {data.skills?.join(", ")}
      </div>
    </div>
  );

  // ==========================================
  // TEMPLATE 5: ATS FRIENDLY
  // ==========================================
  const renderATS = () => (
    <div id="ats-template-root" className="p-8 bg-white text-black min-h-full h-full flex flex-col gap-4 font-sans text-xs">
      {/* Strict ATS Header */}
      <div id="ats-header" className="text-center border-b pb-2">
        <h1 id="ats-name" className="text-xl font-bold uppercase text-black">{data.fullName || "Your Full Name"}</h1>
        <p id="ats-title" className="text-xs font-semibold uppercase mt-0.5 text-neutral-700">{data.jobTitle || "Software Engineer"}</p>
        <div id="ats-contact" className="text-2xs text-black/80 flex flex-wrap justify-center gap-x-4 gap-y-0.5 mt-2">
          {data.email && <span>Email: {data.email}</span>}
          {data.phone && <span>Phone: {data.phone}</span>}
          {data.location && <span>Location: {data.location}</span>}
          {data.website && <span>Website: {data.website}</span>}
        </div>
      </div>

      {/* Summary Section */}
      {data.summary && (
        <div id="ats-summary-section">
          <div id="ats-summary-header" className="font-bold uppercase tracking-wider text-black border-b pb-0.5 mb-1 text-2xs">{selectedLabels.summary}</div>
          <p id="ats-summary-text" className="text-neutral-800 leading-normal text-justify text-2xs">
            {data.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      <div id="ats-experience-section">
        <div id="ats-experience-header" className="font-bold uppercase tracking-wider text-black border-b pb-0.5 mb-1.5 text-2xs">{selectedLabels.experience}</div>
        <div id="ats-experience-list" className="space-y-3">
          {data.experience?.map((exp) => (
            <div id={`ats-exp-item-${exp.id}`} key={exp.id} className="text-2xs">
              <div className="flex justify-between font-bold text-black">
                <span>{exp.company} - {exp.position}</span>
                <span className="font-normal text-neutral-600">{exp.startDate} to {exp.endDate}</span>
              </div>
              {exp.description && <p className="text-neutral-700 leading-relaxed italic text-[10px] my-0.5">{exp.description}</p>}
              {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                <ul className="list-disc pl-4 space-y-0.5 text-neutral-800 text-[10px]">
                  {exp.bulletPoints.map((bp, i) => <li key={i} className="leading-snug">{bp}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div id="ats-education-section">
        <div id="ats-education-header" className="font-bold uppercase tracking-wider text-black border-b pb-0.5 mb-1.5 text-2xs">{selectedLabels.education}</div>
        <div id="ats-education-list" className="space-y-2">
          {data.education?.map((edu) => (
            <div id={`ats-edu-item-${edu.id}`} key={edu.id} className="text-2xs">
              <div className="flex justify-between font-bold text-black">
                <span>{edu.school}</span>
                <span className="font-normal text-neutral-600">{edu.startDate} to {edu.endDate}</span>
              </div>
              <div className="text-neutral-700 text-[10px]">{edu.degree}</div>
              {edu.description && <p className="text-neutral-600 text-[10px] leading-relaxed">{edu.description}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div id="ats-skills-section">
        <div id="ats-skills-header" className="font-bold uppercase tracking-wider text-black border-b pb-0.5 mb-1 text-2xs">{selectedLabels.skills}</div>
        <p id="ats-skills-text" className="text-neutral-800 text-2xs leading-relaxed">
          {data.skills?.join(", ")}
        </p>
      </div>

      {/* Achievements Section */}
      {data.achievements && data.achievements.length > 0 && (
        <div id="ats-achievements-section">
          <div id="ats-achievements-header" className="font-bold uppercase tracking-wider text-black border-b pb-0.5 mb-1 text-2xs">{selectedLabels.achievements}</div>
          <ul id="ats-achievements-list" className="list-disc pl-4 text-neutral-800 text-[10px] leading-snug">
            {data.achievements.map((ach, index) => <li id={`ats-ach-${index}`} key={index}>{ach}</li>)}
          </ul>
        </div>
      )}
    </div>
  );

  // Render correct template based on selection
  const renderSelectedTemplate = () => {
    switch (data.templateId) {
      case "corporate":
        return renderCorporate();
      case "creative":
        return renderCreative();
      case "minimalist":
        return renderMinimal();
      case "ats":
        return renderATS();
      case "modern":
      default:
        return renderModern();
    }
  };

  return (
    <div
      id="printable-resume-wrapper"
      className={`${appliedFontClass} shadow-xl border border-slate-200 aspect-[1/1.414] w-full max-w-[800px] bg-white transition-all overflow-hidden relative select-text`}
      style={{ boxSizing: "border-box" }}
    >
      {renderSelectedTemplate()}
    </div>
  );
}
