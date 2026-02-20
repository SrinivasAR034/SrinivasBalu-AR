export const AIService = {
    generateSummary: async (jobTitle: string): Promise<string> => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const titles = jobTitle.toLowerCase();

        if (titles.includes("engineer") || titles.includes("developer")) {
            return "Innovative Software Engineer with a proven track record of designing and implementing scalable web applications. Expert in full-stack development, cloud infrastructure, and agile methodologies. Committed to delivering high-quality code and optimizing system performance to drive business growth.";
        }

        if (titles.includes("designer") || titles.includes("ux") || titles.includes("ui")) {
            return "Creative UX/UI Designer passionate about crafting intuitive and visually engaging digital experiences. Skilled in user research, wireframing, and prototyping. adept at collaborating with cross-functional teams to translate user needs into elegant design solutions.";
        }

        if (titles.includes("manager") || titles.includes("lead")) {
            return "Results-oriented Project Manager with extensive experience leading cross-functional teams to deliver complex projects on time and within budget. Strong communicator and strategic thinker with a focus on process improvement and stakeholder management.";
        }

        return `Motivated ${jobTitle || "professional"} with strong problem-solving skills and a dedication to continuous learning. Proven ability to adapt to new challenges and work effectively in dynamic environments. eager to contribute to team success and achieve organizational goals.`;
    },

    enhanceExperience: async (role: string, currentDescription: string): Promise<string> => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const bullets = [
            `Spearheaded the development of key features, resulting in a 20% increase in user engagement.`,
            `Optimized database queries, reducing load times by 40% and improving overall system efficiency.`,
            `Collaborated with a team of 5+ developers to deliver high-quality software solutions within strict deadlines.`,
            `Mentored junior team members, fostering a culture of continuous improvements and code excellence.`,
            `Implemented automated testing pipelines, increasing code coverage by 30% and reducing bug rates.`
        ];

        // Maintain existing description if it has content, but append enhanced bullets
        const existing = currentDescription ? `${currentDescription}\n\n` : "";
        return `${existing}• ${bullets[0]}\n• ${bullets[1]}\n• ${bullets[2]}`;
    }
};
