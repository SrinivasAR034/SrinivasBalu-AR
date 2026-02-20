
// Mock Resume Data Structure
const mockResume = {
    personalInfo: { github: "", linkedin: "" },
    summary: "",
    education: [],
    experience: [],
    projects: [],
    skills: []
};

function calculateScore(data) {
    let score = 0;

    // 1. Summary Length (40-120 words) (+15)
    // Simulating word count check
    const summaryWords = data.summary.trim().split(/\s+/).filter(Boolean).length;
    if (summaryWords >= 40 && summaryWords <= 120) {
        score += 15;
    }

    // 2. Projects >= 2 (+10)
    if (data.projects.length >= 2) {
        score += 10;
    }

    // 3. Experience >= 1 (+10)
    if (data.experience.length >= 1) {
        score += 10;
    }

    // 4. Skills >= 8 (+10)
    if (data.skills.length >= 8) {
        score += 10;
    }

    // 5. GitHub or LinkedIn (+10)
    if (data.personalInfo.github || data.personalInfo.linkedin) {
        score += 10;
    }

    // 6. Numbers in bullets (+15)
    const hasNumbers = [...data.experience, ...data.projects].some(item =>
        /\d+|%|\$|k\b/i.test(item.description || "")
    );
    if (hasNumbers) {
        score += 15;
    }

    // 7. Education Complete (+10)
    const eduComplete = data.education.length > 0 && data.education.every(e => e.school && e.degree && e.year);
    if (eduComplete) {
        score += 10;
    }

    // Normalize to 100 (Total possible raw score is 80)
    const normalizedScore = Math.round((score / 80) * 100);
    return Math.min(normalizedScore, 100);
}

// Test Case 1: Empty Resume
const emptyResume = { ...mockResume };
console.log("Test 1 (Empty): Score =", calculateScore(emptyResume), "/ 100");

// Test Case 2: Partial Resume (Summary + 1 Exp)
const partialResume = {
    ...mockResume,
    summary: "This is a summary that is definitely long enough to pass the check because it has more than forty words in it explicitly to verify the condition works as expected for the scoring algorithm we are testing right now.",
    experience: [{ description: "Worked hard" }]
};
console.log("Test 2 (Partial): Score =", calculateScore(partialResume), "/ 100");

// Test Case 3: Perfect Resume
const perfectResume = {
    personalInfo: { github: "link", linkedin: "link" },
    summary: "This is a summary that is definitely long enough to pass the check because it has more than forty words in it explicitly to verify the condition works as expected for the scoring algorithm we are testing right now. Here are some extra words to ensure we pass the count of forty easily.",
    education: [{ school: "A", degree: "B", year: "2020" }],
    experience: [{ description: "Increased revenue by 20%" }], // Has numbers, Exp >= 1
    projects: [{ description: "Project 1" }, { description: "Project 2" }], // 2 Projects
    skills: ["1", "2", "3", "4", "5", "6", "7", "8"] // 8 Skills
};
console.log("Test 3 (Perfect): Score =", calculateScore(perfectResume), "/ 100");
