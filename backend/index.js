import express from "express"
import axios from "axios"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.post("/chat", async (req, res) => {
  if (!process.env.GEMINI_KEY) {
    return res.status(500).json({ error: "GEMINI_KEY environment variable is not set" })
  }
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_KEY}`,
      {
        contents: [
          {
            parts: [{ text: req.body.question }]
          }
        ]
      }
    )

    res.json({
      answer: response.data.candidates[0].content.parts[0].text
    })
  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).json({ error: "Gemini failed" })
  }
})

app.listen(5000, () =>
  console.log("Backend running on port 5000")
)
