import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Premium spacing scale enforcement helper
// although Tailwind already has a scale, this is a good place to document the valid values:
// 2 (8px), 4 (16px), 6 (24px), 10 (40px), 16 (64px)

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function analyzeBulletPoints(text: string) {
    const lines = text.split("\n").filter((line) => line.trim().length > 0);
    const results = lines.map((line) => {
        const trimmed = line.trim();
        const firstWord = trimmed.split(" ")[0]?.toLowerCase().replace(/[^a-z]/g, "");

        const strongVerbs = [
            "built",
            "developed",
            "designed",
            "implemented",
            "led",
            "improved",
            "created",
            "optimized",
            "automated",
            // Additional fallback verbs
            "managed",
            "spearheaded",
            "orchestrated",
            "engineered",
            "formulated",
            "initiated",
            "mentored",
            "coordinated",
            "delivered",
            "produced",
            "deployed"
        ];

        const hasActionVerb = strongVerbs.includes(firstWord || "");
        // Regex to find numbers, %, $, or k (e.g. 10k)
        const hasNumbers = /\d+|%|\$|\bk\b/i.test(trimmed);

        return { line: trimmed, hasActionVerb, hasNumbers };
    });

    return results;
}

export function generatePlainText(data: any): string {
    const { personalInfo, summary, education, experience, projects, skills } = data;
    const lines: string[] = [];

    // Header
    if (personalInfo.fullName) lines.push(personalInfo.fullName.toUpperCase());

    const contactParts = [
        personalInfo.email,
        personalInfo.phone,
        personalInfo.location,
        personalInfo.linkedin,
        personalInfo.github,
        personalInfo.website
    ].filter(Boolean);

    if (contactParts.length > 0) lines.push(contactParts.join(" | "));
    lines.push("");

    // Summary
    if (summary) {
        lines.push("SUMMARY");
        lines.push(summary);
        lines.push("");
    }

    // Experience
    if (experience && experience.length > 0) {
        lines.push("EXPERIENCE");
        experience.forEach((exp: any) => {
            lines.push(`${exp.role} at ${exp.company} (${exp.duration})`);
            if (exp.description) lines.push(exp.description);
            lines.push("");
        });
    }

    // Projects
    if (projects && projects.length > 0) {
        lines.push("PROJECTS");
        projects.forEach((proj: any) => {
            const titleLine = [
                proj.title,
                proj.liveUrl ? `(Live: ${proj.liveUrl})` : "",
                proj.githubUrl ? `(Code: ${proj.githubUrl})` : ""
            ].filter(Boolean).join(" ");

            lines.push(titleLine);

            if (proj.techStack && proj.techStack.length > 0) {
                lines.push(`Tech Stack: ${proj.techStack.join(", ")}`);
            }

            if (proj.description) lines.push(proj.description);
            lines.push("");
        });
    }

    // Education
    if (education && education.length > 0) {
        lines.push("EDUCATION");
        education.forEach((edu: any) => {
            lines.push(`${edu.school} - ${edu.degree} (${edu.year})`);
        });
        lines.push("");
    }

    // Skills
    if (skills) {
        lines.push("SKILLS");
        if (skills.technical && skills.technical.length > 0) lines.push(`Technical: ${skills.technical.join(", ")}`);
        if (skills.tools && skills.tools.length > 0) lines.push(`Tools: ${skills.tools.join(", ")}`);
        if (skills.soft && skills.soft.length > 0) lines.push(`Soft Skills: ${skills.soft.join(", ")}`);
    }

    return lines.join("\n");
}
