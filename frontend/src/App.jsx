import { useState } from "react";

function App() {

  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const uploadPDF = async () => {

    if (!file) {
      alert("Select PDF");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(
      "http://127.0.0.1:8000/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    setLoading(false);

    alert(data.message);
  };

  const askQuestion = async () => {

    if (!question) return;

    setLoading(true);

    const response = await fetch(
      `http://localhost:8080/api/ai/ask?q=${question}`
    );

    const data = await response.json();

    setAnswer(data.answer || data);

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f4f4",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >
        <h1>AI Document Analyzer</h1>

        <p>
          Upload PDF and ask questions using AI
        </p>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <br /><br />

        <button onClick={uploadPDF}>
          Upload PDF
        </button>

        <br /><br />

        <input
          type="text"
          placeholder="Ask question from document..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          style={{
            width: "70%",
            padding: "12px"
          }}
        />

        <button
          onClick={askQuestion}
          style={{
            marginLeft: "10px",
            padding: "12px"
          }}
        >
          Ask AI
        </button>

        <br /><br />

        {loading && <p>Loading...</p>}

        {answer && (
          <div
            style={{
              marginTop: "20px",
              background: "#fafafa",
              padding: "20px",
              borderRadius: "8px"
            }}
          >
            <h3>AI Response</h3>

            <p>{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;