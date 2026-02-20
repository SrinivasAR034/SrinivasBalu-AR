"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface ResumeData {
    personalInfo: {
        fullName: string;
        email: string;
        phone: string;
        location: string;
        website: string;
        linkedin: string;
        github: string;
    };
    summary: string;
    education: {
        id: string;
        school: string;
        degree: string;
        year: string;
    }[];
    experience: {
        id: string;
        company: string;
        role: string;
        duration: string;
        description: string;
    }[];
    projects: {
        id: string;
        title: string;
        description: string;
        techStack: string[];
        liveUrl: string;
        githubUrl: string;
    }[];
    skills: {
        technical: string[];
        soft: string[];
        tools: string[];
    };
}

interface ResumeContextType {
    resumeData: ResumeData;
    updatePersonalInfo: (field: keyof ResumeData["personalInfo"], value: string) => void;
    updateSummary: (value: string) => void;
    addEducation: () => void;
    updateEducation: (id: string, field: string, value: string) => void;
    removeEducation: (id: string) => void;
    addExperience: () => void;
    updateExperience: (id: string, field: string, value: string) => void;
    removeExperience: (id: string) => void;
    addProject: () => void;
    updateProject: (id: string, field: string, value: any) => void;
    removeProject: (id: string) => void;
    updateSkills: (category: keyof ResumeData["skills"], value: string[]) => void;
    loadSampleData: () => void;
    atsScore: number;
    suggestions: string[];
    themeColor: string;
    setThemeColor: (color: string) => void;
    fontFamily: string; // "serif" | "sans"
    setFontFamily: (font: string) => void;
    selectedTemplate: "classic" | "modern" | "minimal";
    setSelectedTemplate: (template: "classic" | "modern" | "minimal") => void;
}

const initialResumeState: ResumeData = {
    personalInfo: {
        fullName: "",
        email: "",
        phone: "",
        location: "",
        website: "",
        linkedin: "",
        github: "",
    },
    summary: "",
    education: [],
    experience: [],
    projects: [],
    skills: {
        technical: [],
        soft: [],
        tools: []
    },
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
    const [resumeData, setResumeData] = useState<ResumeData>(initialResumeState);
    const [atsScore, setAtsScore] = useState(0);
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [themeColor, setThemeColor] = useState("hsl(168, 60%, 40%)");
    const [fontFamily, setFontFamily] = useState("serif");
    const [selectedTemplate, setSelectedTemplate] = useState<"classic" | "modern" | "minimal">("classic");

    // Load from local storage
    useEffect(() => {
        const saved = localStorage.getItem("resumeBuilderData");
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (parsed.resumeData) {
                    let data = parsed.resumeData;

                    // Migration: Skills (Array -> Object)
                    if (Array.isArray(data.skills)) {
                        data.skills = {
                            technical: data.skills,
                            soft: [],
                            tools: []
                        };
                    }

                    // Migration: Projects (name -> title)
                    if (data.projects) {
                        data.projects = data.projects.map((p: any) => ({
                            ...p,
                            title: p.title || p.name || "Untitled Project",
                            techStack: p.techStack || [],
                            liveUrl: p.liveUrl || "",
                            githubUrl: p.githubUrl || "",
                            // Ensure description exists
                            description: p.description || ""
                        }));
                    }

                    setResumeData(data);
                    if (parsed.themeColor) setThemeColor(parsed.themeColor);
                    if (parsed.fontFamily) setFontFamily(parsed.fontFamily);
                    if (parsed.selectedTemplate) setSelectedTemplate(parsed.selectedTemplate);
                } else {
                    setResumeData(parsed);
                }
            } catch (e) {
                console.error("Failed to load resume data", e);
            }
        }
    }, []);

    // Save to local storage & Calculate Score
    useEffect(() => {
        const storageData = {
            resumeData,
            themeColor,
            fontFamily,
            selectedTemplate
        };
        localStorage.setItem("resumeBuilderData", JSON.stringify(storageData));
        calculateScore(resumeData);
    }, [resumeData, themeColor, fontFamily, selectedTemplate]);

    const calculateScore = (data: ResumeData) => {
        let score = 0;
        const newSuggestions: string[] = [];

        // 1. Contact Info (+30 total)
        if (data.personalInfo.fullName) score += 10;
        else newSuggestions.push("Add a full name (+10).");

        if (data.personalInfo.email) score += 10;
        else newSuggestions.push("Add an email address (+10).");

        if (data.personalInfo.phone) score += 5;
        else newSuggestions.push("Add a phone number (+5).");

        if (data.personalInfo.linkedin) score += 5;
        else newSuggestions.push("Add LinkedIn profile (+5).");

        if (data.personalInfo.github) score += 5;
        else newSuggestions.push("Add GitHub profile (+5).");

        // 2. Summary (+20 total)
        if (data.summary.length > 50) {
            score += 10;
        } else {
            newSuggestions.push("Expand summary to > 50 characters (+10).");
        }

        const actionVerbs = ["built", "led", "designed", "improved", "developed", "managed", "created", "orchestrated", "implemented", "reduced", "increased"];
        const hasActionVerbs = actionVerbs.some(verb => data.summary.toLowerCase().includes(verb));
        if (hasActionVerbs) {
            score += 10;
        } else {
            newSuggestions.push("Use action verbs in summary (e.g., 'Built', 'Led') (+10).");
        }

        // 3. Experience (+15)
        // Check for at least 1 experience with content
        const hasValidExperience = data.experience.some(exp => exp.role && exp.company && exp.description.length > 10);
        if (hasValidExperience) {
            score += 15;
        } else {
            newSuggestions.push("Add at least one detailed experience entry (+15).");
        }

        // 4. Education (+10)
        if (data.education.length > 0) {
            score += 10;
        } else {
            newSuggestions.push("Add education details (+10).");
        }

        // 5. Projects (+10)
        if (data.projects.length > 0) {
            score += 10;
        } else {
            newSuggestions.push("Add at least one project (+10).");
        }

        // 6. Skills (+10)
        const totalSkills = data.skills.technical.length + data.skills.soft.length + data.skills.tools.length;
        if (totalSkills >= 5) {
            score += 10;
        } else {
            newSuggestions.push(`Add ${5 - totalSkills} more skills using tags (+10).`);
        }

        // Clamp 0-100
        setAtsScore(Math.min(Math.max(score, 0), 100));
        setSuggestions(newSuggestions);
    };

    const updatePersonalInfo = (field: keyof ResumeData["personalInfo"], value: string) => {
        setResumeData((prev) => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, [field]: value },
        }));
    };

    const updateSummary = (value: string) => {
        setResumeData((prev) => ({ ...prev, summary: value }));
    };

    const addEducation = () => {
        setResumeData((prev) => ({
            ...prev,
            education: [
                ...prev.education,
                { id: crypto.randomUUID(), school: "", degree: "", year: "" },
            ],
        }));
    };

    const updateEducation = (id: string, field: string, value: string) => {
        setResumeData((prev) => ({
            ...prev,
            education: prev.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
        }));
    };

    const removeEducation = (id: string) => {
        setResumeData((prev) => ({
            ...prev,
            education: prev.education.filter((e) => e.id !== id),
        }));
    };

    const addExperience = () => {
        setResumeData((prev) => ({
            ...prev,
            experience: [
                ...prev.experience,
                { id: crypto.randomUUID(), company: "", role: "", duration: "", description: "" },
            ],
        }));
    };

    const updateExperience = (id: string, field: string, value: string) => {
        setResumeData((prev) => ({
            ...prev,
            experience: prev.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
        }));
    };

    const removeExperience = (id: string) => {
        setResumeData((prev) => ({
            ...prev,
            experience: prev.experience.filter((e) => e.id !== id),
        }));
    };

    const addProject = () => {
        setResumeData((prev) => ({
            ...prev,
            projects: [
                ...prev.projects,
                { id: crypto.randomUUID(), title: "", description: "", techStack: [], liveUrl: "", githubUrl: "" },
            ],
        }));
    };

    const updateProject = (id: string, field: string, value: any) => {
        setResumeData((prev) => ({
            ...prev,
            projects: prev.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
        }));
    };

    const removeProject = (id: string) => {
        setResumeData((prev) => ({
            ...prev,
            projects: prev.projects.filter((p) => p.id !== id),
        }));
    };

    const updateSkills = (category: keyof ResumeData["skills"], value: string[]) => {
        setResumeData((prev) => ({
            ...prev,
            skills: {
                ...prev.skills,
                [category]: value
            }
        }));
    };

    const loadSampleData = () => {
        setResumeData({
            personalInfo: {
                fullName: "Alex Rivera",
                email: "alex.rivera@example.com",
                phone: "+1 (555) 123-4567",
                location: "San Francisco, CA",
                website: "alexrivera.dev",
                linkedin: "linkedin.com/in/alexrivera",
                github: "github.com/alexrivera",
            },
            summary: "Senior Full Stack Engineer with 6+ years of experience building scalable web applications. Passionate about AI integration and developer tools.",
            education: [
                { id: "1", school: "University of California, Berkeley", degree: "B.S. Computer Science", year: "2018" },
            ],
            experience: [
                {
                    id: "1",
                    company: "TechNova Inc.",
                    role: "Senior Software Engineer",
                    duration: "2021 - Present",
                    description: "Led the migration of legacy monolith to microservices architecture. Improved system layout latency by 40%."
                },
                {
                    id: "2",
                    company: "Creative Solutions",
                    role: "Software Developer",
                    duration: "2018 - 2021",
                    description: "Developed and maintained client-facing e-commerce platforms using React and Node.js."
                },
            ],
            projects: [
                {
                    id: "1",
                    title: "AI Resume Builder",
                    description: "A Next.js application for generating ATS-friendly resumes using AI.",
                    techStack: ["Next.js", "TypeScript", "OpenAI API"],
                    liveUrl: "https://ai-resume.com",
                    githubUrl: "github.com/alexrivera/ai-resume"
                }
            ],
            skills: {
                technical: ["React", "Next.js", "TypeScript", "Node.js"],
                soft: ["Team Leadership", "Communication"],
                tools: ["AWS", "Docker", "Git"]
            },
        });
    };

    return (
        <ResumeContext.Provider
            value={{
                resumeData,
                updatePersonalInfo,
                updateSummary,
                addEducation,
                updateEducation,
                removeEducation,
                addExperience,
                updateExperience,
                removeExperience,
                addProject,
                updateProject,
                removeProject,
                updateSkills,
                loadSampleData,
                atsScore,
                suggestions,
                themeColor,
                setThemeColor,
                fontFamily,
                setFontFamily,
                selectedTemplate,
                setSelectedTemplate,
            }}
        >
            {children}
        </ResumeContext.Provider>
    );
}

export function useResume() {
    const context = useContext(ResumeContext);
    if (context === undefined) {
        throw new Error("useResume must be used within a ResumeProvider");
    }
    return context;
}
