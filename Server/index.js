import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';
import express from "express";
import multer from "multer";
import fs from "fs";
import cors from "cors";

const app = express();
app.use(cors());
const upload = multer();
const GEMINI_MODEL = "gemini-3.5-flash-lite";
const API_KEY = process.env.GEMINI_API_KEY;
const PORT = process.env.PORT || 3000;

const ai = new GoogleGenAI({
    apiKey: API_KEY,
});

app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server ready on http://localhost:${PORT}`);
});

app.get("/" , (req,res) => {
    res.send("Hallo Hendi");
})

app.post("/generate-text" , async (req,res) => {
    const { prompt } = req.body;

    try {
        const response = await ai.models.generateContent({
            model : GEMINI_MODEL,
            contents : prompt,
        })
        res.status(200).json({result : response.text});
    }catch (eror){
        console.log(eror);
        res.status(500).json({eror : "Internal Server Error"});
    }
})
  
app.post("/generate-from-image", upload.single("image"), async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                error: "Image is required"
            });
        }
        const { prompt } = req.body;
        const base64Image = req.file.buffer.toString("base64");
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {
                    text: prompt
                },
                {
                    inlineData: {
                        data: base64Image,
                        mimeType: req.file.mimetype
                    }
                }
            ]
        });

        res.status(200).json({
            result: response.text
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
});

app.post("/generate-from-document", upload.single("document"), async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                error: "Document is required"
            });
        }

        const { prompt } = req.body;

        const base64Document = req.file.buffer.toString("base64");

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {
                    text: prompt || "Tolong buat ringkasan dari dokumen berikut."
                },
                {
                    inlineData: {
                        data: base64Document,
                        mimeType: req.file.mimetype
                    }
                }
            ]
        });

        res.status(200).json({
            result: response.text
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }
});

app.post("/generate-from-audio", upload.single("audio"), async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                error: "Audio is required"
            });
        }

        const { prompt } = req.body;

        const base64Audio = req.file.buffer.toString("base64");

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {
                    text: prompt || "Tolong buatkan transkrip dari rekaman audio berikut."
                },
                {
                    inlineData: {
                        data: base64Audio,
                        mimeType: req.file.mimetype
                    }
                }
            ]
        });

        res.status(200).json({
            result: response.text
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }
});


app.post("/api/chat", async (req, res) => {
    try {

        const { conversation } = req.body;

        if (!Array.isArray(conversation)) {
            return res.status(400).json({
                error: "Conversation must be an array."
            });
        }

        const contents = conversation.map(({ role, text }) => ({
            role,
            parts: [
                {
                    text
                }
            ]
        }));

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents,
            config: {
                temperature: 0.9,
                systemInstruction: "Jawab seluruh pertanyaan menggunakan bahasa Indonesia."
            }
        });

        res.status(200).json({
            result: response.text
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }
});