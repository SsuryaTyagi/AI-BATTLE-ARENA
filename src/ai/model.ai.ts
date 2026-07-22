import config from "../config/config.js";
import { ChatMistralAI } from "@langchain/mistralai";
import { ChatCohere } from "@langchain/cohere";
import { ChatGroq } from "@langchain/groq";

// Competitors (Mistral vs Cohere)
export const mistralModel = new ChatMistralAI({
    model: "mistral-medium-latest",
    apiKey: config.MISTRAL_API_KEY
});

export const cohereModel = new ChatCohere({
    model: "command-a-03-2025",
    apiKey: config.COHERE_API_KEY
});

export const judgeModel = new ChatGroq({
    model: "llama-3.1-8b-instant",
    apiKey: config.GROQ_API_KEY
});