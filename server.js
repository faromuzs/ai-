import express from 'express';
import Groq from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const groq = new Groq({ 
  apiKey: process.env.GROQ_API_KEY 
});

app.get('/tts', async (req, res) => {
    try {
        const text = req.query.text;
        const voice = req.query.voice || "troy";

        if (!text) {
            return res.status(400).send("Missing 'text' parameter");
        }

        const response = await groq.audio.speech.create({
            model: "canopylabs/orpheus-v1-english",
            voice: voice,
            input: text,
            response_format: "mp3"
        });

        const buffer = Buffer.from(await response.arrayBuffer());

        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Cache-Control', 'no-cache');
        res.send(buffer);

    } catch (error) {
        console.error(error);
        res.status(500).send("Error generating TTS: " + error.message);
    }
});

// Use Render's dynamic port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Groq TTS Proxy running on port ${PORT}`);
});
