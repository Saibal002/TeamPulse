
import Groq from "groq-sdk";
import { env } from "../config/env.js";

const groq = new Groq({
  apiKey: env.GROQ_API_KEY,
  timeout: 30000,
  maxRetries: 1,
});

export const generateAIResponse = async (prompt, responseFormat = null) => {
  const request = {
    model: env.GROQ_MODEL,
    messages: [
      {
        role: "system",
        content: "You are the TeamPulse AI assistant.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.3,
    max_completion_tokens: 1200,
  };

  if (responseFormat) {
    request.response_format = responseFormat;
  }

  const completion = await groq.chat.completions.create(request);

  return completion.choices[0]?.message?.content || "";
};
