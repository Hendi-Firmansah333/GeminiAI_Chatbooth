import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function runTest() {
    try {
        console.log(`Testing gemini-3.5-flash...`);
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: "hi",
        });
        console.log(`SUCCESS:`, response.text);
    } catch (e) {
        console.log(`FAILED:`, e.message);
    }
}

runTest();
