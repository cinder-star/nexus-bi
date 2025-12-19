import OpenAI from "openai"

const baseURL = process.env.OPENROUTER_BASE_URL ?? "https://openrouter.ai/api/v1"
const model = process.env.OPENROUTER_MODEL ?? "grok-2-latest" // Grok 4.1 via OpenRouter

export const openrouter = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL,
  defaultHeaders: {
    "HTTP-Referer": process.env.OPENROUTER_SITE_URL ?? "http://localhost:3000",
    "X-Title": process.env.OPENROUTER_APP_NAME ?? "Nexus BI",
  },
})

export const OPENROUTER_MODEL = model
