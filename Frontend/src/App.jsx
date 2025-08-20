import React, { useState, useEffect } from "react";
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from "axios";
import "./App.css";

// Consider moving this to a config file or environment variable
const API_ENDPOINT = "http://localhost:3000/ai/get-review";

// Extracted style for the editor
const editorStyle = {
  fontFamily: "Fira Code, Fira Mono, monospace",
  fontSize: "18px",
  border: "1px solid #ddd",
  borderRadius: "5px",
  height: "100%",
  overflow: "auto",
  width: "100%",
};

/**
 * App Component - A code editor with AI review functionality.
 */
function App() {
  const [code, setCode] = useState(`function sum() {\n  return 1 + 1;\n}`);
  const [review, setReview] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Add loading state

  useEffect(() => {
    prism.highlightAll();
  }, []);

  /**
   * Sends code to the server for AI review and updates the review state.
   */
  async function reviewCode() {
    setIsLoading(true); // Start loading
    try {
      const response = await axios.post(API_ENDPOINT, { code });
      setReview(response.data);
    } catch (error) {
      console.error("Error during code review:", error);
      setReview(
        "An error occurred while reviewing the code. Please check the console for details."
      );
    } finally {
      setIsLoading(false); // End loading
    }
  }

  return (
    <main>
      <div className="left">
        <div className="code">
          <Editor
            value={code}
            onValueChange={(code) => setCode(code)}
            highlight={(code) =>
              prism.highlight(code, prism.languages.javascript, "javascript")
            }
            padding={10}
            style={editorStyle}
          />
        </div>
        <div
          onClick={reviewCode}
          className="review"
          disabled={isLoading} // Disable the button while loading
        >
          {isLoading ? "Reviewing..." : "Review"}
        </div>
      </div>
      <div className="right">
        <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
      </div>
    </main>
  );
}

export default App;
