import { useState } from "react"
import axios from "axios"

function App() {
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")
  const [loading, setLoading] = useState(false)

  async function generateAnswer() {
    if (!question) return
    setLoading(true)

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        question
      })
      setAnswer(res.data.answer)
    } catch {
      setAnswer("Error from server ❌")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <h2>Chat AI</h2>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <br />

      <button onClick={generateAnswer}>
        {loading ? "Thinking..." : "Ask"}
      </button>

      <p>{answer}</p>
    </>
  )
}

export default App
