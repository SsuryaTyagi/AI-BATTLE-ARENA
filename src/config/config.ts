import { config as dotenvConfig } from "dotenv"
import { read } from "node:fs";
dotenvConfig();


type CONFIG = {
    readonly GROQ_API_KEY: string,
    readonly COHERE_API_KEY: string,
    readonly MISTRAL_API_KEY: string
}


const config: CONFIG = {
    GROQ_API_KEY: process.env.GROQ_API_KEY || "",
    COHERE_API_KEY: process.env.COHERE_API_KEY || "",
    MISTRAL_API_KEY: process.env.MISTRAL_API_KEY || ""
}

export default config