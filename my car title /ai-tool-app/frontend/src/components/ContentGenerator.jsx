import React, { useState } from 'react';

const ContentGenerator = () => {
    const [inputText, setInputText] = useState('');
    const [generatedContent, setGeneratedContent] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleInputChange = (event) => {
        setInputText(event.target.value);
    };

    const handleGenerateContent = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: inputText }),
            });
            if (!response.ok) {
                throw new Error('Failed to generate content');
            }
            const data = await response.json();
            setGeneratedContent(data.content);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Content Generator</h2>
            <textarea
                value={inputText}
                onChange={handleInputChange}
                placeholder="Enter your text here..."
            />
            <button onClick={handleGenerateContent} disabled={loading}>
                {loading ? 'Generating...' : 'Generate Content'}
            </button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {generatedContent && (
                <div>
                    <h3>Generated Content:</h3>
                    <p>{generatedContent}</p>
                </div>
            )}
        </div>
    );
};

export default ContentGenerator;