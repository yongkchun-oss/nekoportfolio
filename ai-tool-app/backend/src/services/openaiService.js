class OpenAIService {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.openai.com/v1';
    }

    async fetchGeneratedContent(prompt) {
        const response = await fetch(`${this.baseUrl}/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: 'text-davinci-003',
                prompt: prompt,
                max_tokens: 150
            })
        });

        if (!response.ok) {
            throw new Error('Error fetching generated content');
        }

        const data = await response.json();
        return data.choices[0].text.trim();
    }

    async analyzeContent(content) {
        const response = await fetch(`${this.baseUrl}/engines/davinci-codex/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                prompt: `Analyze the following content: ${content}`,
                max_tokens: 150
            })
        });

        if (!response.ok) {
            throw new Error('Error analyzing content');
        }

        const data = await response.json();
        return data.choices[0].text.trim();
    }
}

export default OpenAIService;