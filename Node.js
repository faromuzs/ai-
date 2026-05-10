// server.js
import Groq from 'groq-sdk';
import express from 'express';
import { writeFileSync } from 'fs';

const app = express();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.get('/tts', async (req, res) => {
    const text = req.query.text || "Hello";
    const voice = req.query.voice || "troy";

    const response = await groq.audio.speech.create({
        model: "canopylabs/orpheus-v1-english",
        voice: voice,
        input: text,
        response_format: "mp3"
    });

    const buffer = Buffer.from(await response.arrayBuffer());
    // In production: upload to S3/R2 and return public URL
    res.set('Content-Type', 'audio/mpeg');
    res.send(buffer);
});

app.listen(3000);
