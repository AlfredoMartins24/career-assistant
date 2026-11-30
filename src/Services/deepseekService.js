const prompts = new Map([
    ["Resume Review", "Evaluates clarity, structure, and impact. Suggests improvements."],
    ["Strengths and Weaknesses", "Identifies demonstrated competencies and areas for improvement."],
    ["Interview Preparation", "Suggests interview questions based on the resume."]
]);

export async function askDeepSeek(resumeText, analysisType) {
    const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY?.trim();

    const text = resumeText.trim();
    const prompt = prompts.get(analysisType);

    if (!text) {
        throw new Error("Paste a fictitious resume.");
    }

    if (!prompt) {
        throw new Error("Choose a type of analysis.");
    }

    if (!apiKey) {
        throw new Error("Set the key in .env.local.");
    }

    const response = await fetch(
        "https://api.deepseek.com/chat/completions",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "deepseek-flash",
                stream: false,
                thinking: { type: "disabled" },
                messages: [
                    {
                        role: "system",
                        content: `Answer in english. ${prompt}`
                    },
                    {
                        role: "user",
                        content: text
                    }
                ]
            })
        }
    );

    if (!response.ok) {
        throw new Error(
            `Error DeepSeek (HTTP ${response.status})`
        );
    }

    const data = await response.json();
    const choice = data?.choices?.[0];

    if (choice?.finish_reason === "length") {
        throw new Error("The response was incomplete. Try a shorter text.");
    }

    if (choice && choice.finish_reason !== "stop") {
        throw new Error("The analysis was interrupted. Try again.");
    }

    const analysis = choice?.message?.content?.trim();

    if (!analysis) {
        throw new Error("DeepSeek returned an empty analysis.");
    }

    return analysis;
}