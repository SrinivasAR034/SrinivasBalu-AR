"use client";

import React, { useRef } from "react";
import { useResume } from "@/context/resume-context";
import { cn } from "@/lib/utils";
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from "lucide-react";

export function ResumePreview() {
    const { resumeData, themeColor, fontFamily, selectedTemplate } = useResume();
    const { personalInfo, summary, education, experience, projects, skills } = resumeData;
    const containerRef = useRef<HTMLDivElement>(null);

    // Dynamic Styles based on Template
    const isClassic = selectedTemplate === "classic";
    const isModern = selectedTemplate === "modern";
    const isMinimal = selectedTemplate === "minimal";

    // Typography
    const fontClass = isMinimal ? "font-sans" : fontFamily === "serif" ? "font-serif" : "font-sans";

    // --- RENDER HELPERS ---

    const ContactItem = ({ icon: Icon, value, link, className }: any) => {
        if (!value) return null;
        return (
            <div className={cn("flex items-center gap-1.5", className)}>
                <Icon className="h-3.5 w-3.5 opacity-70" />
                {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline text-inherit">
                        {value.replace(/^https?:\/\//, '')}
                    </a>
                ) : (
                    <span>{value}</span>
                )}
            </div>
        );
    };

    // --- LAYOUTS ---

    // 1. CLASSIC LAYOUT (Original)
    if (isClassic) {
        return (
            <div
                ref={containerRef}
                id="resume-preview"
                className={cn("w-full h-full bg-white text-slate-900 p-[10mm]", fontClass)}
                style={{ fontFamily: isMinimal ? 'sans-serif' : undefined }}
            >
                {/* Header */}
                <header className="border-b-2 pb-6 mb-6" style={{ borderColor: themeColor }}>
                    <h1 className="text-4xl font-bold uppercase tracking-wide mb-2" style={{ color: themeColor }}>
                        {personalInfo.fullName}
                    </h1>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                        <ContactItem icon={Mail} value={personalInfo.email} link={`mailto:${personalInfo.email}`} />
                        <ContactItem icon={Phone} value={personalInfo.phone} />
                        <ContactItem icon={MapPin} value={personalInfo.location} />
                        <ContactItem icon={Globe} value={personalInfo.website} link={personalInfo.website} />
                        <ContactItem icon={Linkedin} value={personalInfo.linkedin} link={`https://${personalInfo.linkedin}`} />
                        <ContactItem icon={Github} value={personalInfo.github} link={`https://${personalInfo.github}`} />
                    </div>
                </header>

                {/* Summary */}
                {summary && (
                    <section className="mb-6">
                        <h2 className="text-sm font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: themeColor, borderColor: '#e2e8f0' }}>
                            Professional Summary
                        </h2>
                        <p className="text-sm leading-relaxed text-slate-700">{summary}</p>
                    </section>
                )}

                {/* Experience */}
                {experience.length > 0 && (
                    <section className="mb-6">
                        <h2 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-1" style={{ color: themeColor, borderColor: '#e2e8f0' }}>
                            Experience
                        </h2>
                        <div className="space-y-5">
                            {experience.map((exp) => (
                                <div key={exp.id} className="break-inside-avoid">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="text-base font-bold text-slate-900">{exp.role}</h3>
                                        <span className="text-sm font-medium text-slate-600">{exp.duration}</span>
                                    </div>
                                    <div className="text-sm font-semibold text-slate-700 mb-1">{exp.company}</div>
                                    <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-wrap">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects */}
                {projects.length > 0 && (
                    <section className="mb-6">
                        <h2 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-1" style={{ color: themeColor, borderColor: '#e2e8f0' }}>
                            Projects
                        </h2>
                        <div className="space-y-4">
                            {projects.map((proj) => (
                                <div key={proj.id} className="break-inside-avoid">
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="text-base font-bold text-slate-900">{proj.title}</h3>
                                        <div className="flex gap-3 text-xs">
                                            {proj.liveUrl && <a href={proj.liveUrl} className="text-blue-600 hover:underline">Live Demo</a>}
                                            {proj.githubUrl && <a href={proj.githubUrl} className="text-blue-600 hover:underline">Source Code</a>}
                                        </div>
                                    </div>
                                    {proj.techStack?.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mt-1 mb-1">
                                            {proj.techStack.map(t => (
                                                <span key={t} className="text-[10px] px-1.5 py-0.5 bg-slate-100 rounded text-slate-600">{t}</span>
                                            ))}
                                        </div>
                                    )}
                                    <p className="text-sm leading-relaxed text-slate-600">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {education.length > 0 && (
                    <section className="mb-6">
                        <h2 className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-1" style={{ color: themeColor, borderColor: '#e2e8f0' }}>
                            Education
                        </h2>
                        <div className="space-y-3">
                            {education.map((edu) => (
                                <div key={edu.id} className="flex justify-between items-baseline break-inside-avoid">
                                    <div>
                                        <h3 className="text-base font-bold text-slate-900">{edu.school}</h3>
                                        <div className="text-sm text-slate-700">{edu.degree}</div>
                                    </div>
                                    <span className="text-sm font-medium text-slate-600">{edu.year}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills */}
                {(skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0) && (
                    <section>
                        <h2 className="text-sm font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: themeColor, borderColor: '#e2e8f0' }}>
                            Skills
                        </h2>
                        <div className="space-y-2 text-sm text-slate-700">
                            {skills.technical.length > 0 && <div><span className="font-semibold">Technical:</span> {skills.technical.join(", ")}</div>}
                            {skills.soft.length > 0 && <div><span className="font-semibold">Soft:</span> {skills.soft.join(", ")}</div>}
                            {skills.tools.length > 0 && <div><span className="font-semibold">Tools:</span> {skills.tools.join(", ")}</div>}
                        </div>
                    </section>
                )}
            </div>
        );
    }

    // 2. MODERN LAYOUT (Sidebar)
    if (isModern) {
        return (
            <div
                ref={containerRef}
                id="resume-preview"
                className="w-full h-full bg-white flex"
                style={{ fontFamily: 'sans-serif' }}
            >
                {/* Sidebar */}
                <aside className="w-[32%] h-full p-6 text-white flex flex-col gap-6 print:bg-slate-800 print:text-white" style={{ backgroundColor: themeColor }}>
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold leading-tight">{personalInfo.fullName}</h1>
                        <p className="opacity-90 text-sm whitespace-pre-wrap">{summary}</p>
                    </div>

                    <div className="space-y-3 text-sm opacity-90">
                        <ContactItem icon={Mail} value={personalInfo.email} link={`mailto:${personalInfo.email}`} className="text-white" />
                        <ContactItem icon={Phone} value={personalInfo.phone} className="text-white" />
                        <ContactItem icon={MapPin} value={personalInfo.location} className="text-white" />
                        <ContactItem icon={Globe} value={personalInfo.website} link={personalInfo.website} className="text-white" />
                        <ContactItem icon={Linkedin} value={personalInfo.linkedin} link={`https://${personalInfo.linkedin}`} className="text-white" />
                    </div>

                    {/* Skills in Sidebar */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider border-b border-white/20 pb-1">Skills</h3>
                        <div className="flex flex-wrap gap-1.5">
                            {[...skills.technical, ...skills.tools].map(skill => (
                                <span key={skill} className="bg-white/20 px-2 py-0.5 rounded text-xs">{skill}</span>
                            ))}
                        </div>
                        {skills.soft.length > 0 && (
                            <div className="mt-2">
                                <p className="text-xs font-semibold mb-1 opacity-80">Soft Skills</p>
                                <p className="text-xs opacity-90 leading-relaxed">{skills.soft.join(", ")}</p>
                            </div>
                        )}
                    </div>

                    {/* Education in Sidebar for Modern */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider border-b border-white/20 pb-1">Education</h3>
                        {education.map(edu => (
                            <div key={edu.id} className="text-sm">
                                <div className="font-bold">{edu.school}</div>
                                <div className="opacity-90">{edu.degree}</div>
                                <div className="opacity-75 text-xs">{edu.year}</div>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-8 text-slate-800">
                    {/* Experience */}
                    {experience.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-lg font-bold uppercase tracking-wider mb-4 text-slate-900 border-b-2 pb-1" style={{ borderColor: themeColor, color: themeColor }}>
                                Experience
                            </h2>
                            <div className="space-y-6">
                                {experience.map((exp) => (
                                    <div key={exp.id} className="break-inside-avoid">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="text-base font-bold text-slate-900">{exp.role}</h3>
                                            <span className="text-sm font-medium text-slate-500">{exp.duration}</span>
                                        </div>
                                        <div className="text-sm font-semibold text-slate-700 mb-2">{exp.company}</div>
                                        <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-wrap">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Projects */}
                    {projects.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold uppercase tracking-wider mb-4 text-slate-900 border-b-2 pb-1" style={{ borderColor: themeColor, color: themeColor }}>
                                Projects
                            </h2>
                            <div className="space-y-5">
                                {projects.map((proj) => (
                                    <div key={proj.id} className="break-inside-avoid">
                                        <div className="flex justify-between items-baseline">
                                            <h3 className="text-base font-bold text-slate-900">{proj.title}</h3>
                                            <div className="flex gap-3 text-xs">
                                                {proj.liveUrl && <a href={proj.liveUrl} className="text-slate-500 hover:text-slate-900">Live</a>}
                                                {proj.githubUrl && <a href={proj.githubUrl} className="text-slate-500 hover:text-slate-900">Code</a>}
                                            </div>
                                        </div>
                                        {proj.techStack?.length > 0 && (
                                            <div className="flex flex-wrap gap-1 mt-1 mb-1.5">
                                                {proj.techStack.map(t => (
                                                    <span key={t} className="text-[10px] px-1.5 py-0.5 bg-slate-100 rounded text-slate-600 font-medium">{t}</span>
                                                ))}
                                            </div>
                                        )}
                                        <p className="text-sm leading-relaxed text-slate-600">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </main>
            </div>
        );
    }

    // 3. MINIMAL LAYOUT
    return (
        <div
            ref={containerRef}
            id="resume-preview"
            className="w-full h-full bg-white text-slate-900 p-[10mm] font-sans"
        >
            {/* Header - Centered */}
            <header className="mb-8 text-center">
                <h1 className="text-3xl font-light uppercase tracking-[0.2em] mb-3" style={{ color: themeColor }}>
                    {personalInfo.fullName}
                </h1>
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-500 uppercase tracking-widest">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.location && <span>{personalInfo.location}</span>}
                    {personalInfo.website && <span>{personalInfo.website.replace(/^https?:\/\//, '')}</span>}
                </div>
            </header>

            {/* Content with lots of whitespace */}
            <div className="space-y-8">
                {/* Summary */}
                {summary && (
                    <section>
                        <p className="text-sm leading-loose text-slate-700 max-w-2xl mx-auto text-center">{summary}</p>
                    </section>
                )}

                {/* Experience */}
                {experience.length > 0 && (
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 text-center">Experience</h2>
                        <div className="space-y-8">
                            {experience.map((exp) => (
                                <div key={exp.id} className="grid grid-cols-[120px_1fr] gap-6 break-inside-avoid">
                                    <div className="text-xs text-slate-400 font-medium pt-1 text-right">{exp.duration}</div>
                                    <div>
                                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">{exp.role}</h3>
                                        <div className="text-xs font-semibold text-slate-600 mb-2" style={{ color: themeColor }}>{exp.company}</div>
                                        <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-wrap">{exp.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects */}
                {projects.length > 0 && (
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 text-center">Projects</h2>
                        <div className="grid grid-cols-1 gap-6">
                            {projects.map((proj) => (
                                <div key={proj.id} className="text-center md:text-left md:grid md:grid-cols-[120px_1fr] md:gap-6 break-inside-avoid">
                                    <div className="hidden md:block text-xs text-slate-400 font-medium pt-1 text-right">
                                        {proj.techStack?.[0] || "Project"}
                                    </div>
                                    <div>
                                        <div className="flex flex-col md:flex-row md:justify-between mb-1">
                                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1 md:mb-0">{proj.title}</h3>
                                            <div className="flex justify-center md:justify-end gap-2 text-xs">
                                                {proj.liveUrl && <a href={proj.liveUrl} className="text-slate-400 hover:text-slate-900">Live</a>}
                                                {proj.githubUrl && <a href={proj.githubUrl} className="text-slate-400 hover:text-slate-900">Code</a>}
                                            </div>
                                        </div>
                                        <p className="text-sm leading-relaxed text-slate-600 mb-2">{proj.description}</p>
                                        <div className="flex gap-2 justify-center md:justify-start">
                                            {proj.techStack?.slice(0, 4).map(t => (
                                                <span key={t} className="text-[10px] text-slate-400 border px-1.5 rounded-full">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {education.length > 0 && (
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4 text-center">Education</h2>
                        <div className="text-center text-sm">
                            {education.map(edu => (
                                <div key={edu.id} className="mb-2 break-inside-avoid">
                                    <span className="font-bold">{edu.school}</span>
                                    <span className="mx-2 text-slate-300">|</span>
                                    <span>{edu.degree}</span>
                                    <span className="mx-2 text-slate-300">|</span>
                                    <span className="text-slate-500">{edu.year}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
