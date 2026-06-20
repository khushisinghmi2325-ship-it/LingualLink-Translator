const express = require("express");
const cors = require("cors");
const translate = require("translate-google");
const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("LingualLink Backend is Running 🚀");
});

// Translation Route
app.post("/translate", async (req, res) => {

    console.log("Request Body:", req.body);

    try {

        const { text, targetLanguage } = req.body;

        const translatedText = await translate(text, {
            to: targetLanguage
        });

        console.log("Translated:", translatedText);

        res.json({
            translatedText
        });

    } catch (error) {

        console.error("Translation Error:", error);

        res.status(500).json({
            error: "Translation failed"
        });
    }
});

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});