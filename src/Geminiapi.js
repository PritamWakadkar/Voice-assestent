const apiKey = import.meta.env.VITE_API_KEY;
const modelId = "gemini-2.5-flash";
const baseUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${apiKey}`;

async function run(prompt) {
  const delays = [1000, 2000, 4000, 8000, 16000];
  let lastError;

  for (let i = 0; i <= delays.length; i++) {
    try {
      const response = await fetch(baseUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }],
          tools: [{ "google_search": {} }], 
          generationConfig: {
            temperature: 1,
            topP: 0.95,
            topK: 40,
            maxOutputTokens: 1024,
          }
        }),
      });

      if (response.status === 429) {
        if (i < delays.length) {
          await new Promise((res) => setTimeout(res, delays[i]));
          continue; // Retry the request
        }
        throw new Error("Rate limit exceeded after maximum retries.");
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
      }

      const result = await response.json();
      
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!text) {
        throw new Error("Invalid response format: No text content found.");
      }

      return text;

    } catch (error) {
      lastError = error;      
    }
  }

  console.error("Gemini Error:", lastError);
  return "Sorry, I'm currently experiencing high traffic. Please try again in a few moments.";
}

export default run;