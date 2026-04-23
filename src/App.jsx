import React, { useState, useEffect } from "react";
import { API_KEY, URL } from "./constants";
import Answers from "./components/Answers";
import ThemeToggle from "./components/ThemeToggle";

const App = () => {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleAskQuestion = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setResult(null);

    const payload = {
      contents: [
        {
          parts: [
            {
              text: question,
            },
          ],
        },
      ],
    };

    try {
      let resp = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": API_KEY,
        },
        body: JSON.stringify(payload),
      });
      let data = await resp.json();

      let dataString = data.candidates[0].content.parts[0].text;
      dataString = dataString
        .split("* ")
        .map((item) => item.trim())
        .filter((item) => item);

      setResult(dataString);
    } catch (error) {
      console.error("Error:", error);
      setResult(["Sorry, an error occurred. Please try again."]);
    } finally {
      setIsLoading(false);
      setQuestion("");
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 theme-transition ${
        theme === "dark" ? "bg-slate-900" : "bg-slate-50"
      }`}
    >
      <div className="grid grid-cols-5 h-screen">
        {/* Sidebar */}
        <aside
          className={`col-span-1 ${
            theme === "dark"
              ? "bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-slate-700"
              : "bg-gradient-to-b from-slate-100 via-gray-50 to-slate-100 border-slate-200"
          } border-r shadow-2xl transition-colors duration-300`}
        >
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h1
                className={`text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent`}
              >
                AI Assistant
              </h1>
            </div>

            <div className="space-y-4">
              <div
                className={`p-4 ${
                  theme === "dark" ? "bg-slate-800/50" : "bg-slate-200/50"
                } rounded-xl backdrop-blur-sm transition-colors duration-300`}
              >
                <div
                  className={`flex items-center gap-2 ${
                    theme === "dark" ? "text-slate-300" : "text-slate-600"
                  } mb-2`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm font-medium">Info</span>
                </div>
                <p
                  className={`text-xs ${
                    theme === "dark" ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Ask me anything about any topic. I'm here to help you 24/7!
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="col-span-4 flex flex-col h-screen">
          {/* Header */}
          <div
            className={`flex justify-between items-center p-4 border-b ${
              theme === "dark" ? "border-slate-700" : "border-slate-200"
            } bg-opacity-50 backdrop-blur-sm transition-colors duration-300`}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span
                className={`text-sm ${
                  theme === "dark" ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Online
              </span>
            </div>
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>

          {/* Chat Container */}
          <div className="flex-1 overflow-y-auto hide-scrollbar p-8">
            {!result && !isLoading && (
              <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-2xl">
                  <svg
                    className="w-12 h-12 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <h2
                  className={`text-2xl font-bold ${
                    theme === "dark" ? "text-slate-300" : "text-slate-700"
                  } mb-2`}
                >
                  How can I help you today?
                </h2>
                <p
                  className={`${
                    theme === "dark" ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Ask me anything - from coding to creative writing!
                </p>
              </div>
            )}

            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg animate-pulse"></div>
                  </div>
                </div>
                <p
                  className={`mt-4 ${
                    theme === "dark" ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Thinking...
                </p>
              </div>
            )}

            {result && (
              <div className="max-w-4xl mx-auto space-y-4 animate-fade-in">
                <div className="flex items-start gap-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-xs ${
                        theme === "dark" ? "text-slate-400" : "text-slate-500"
                      } mb-2`}
                    >
                      AI Assistant
                    </p>
                    <ul className="space-y-2">
                      {result.map((item, idx) => (
                        <li key={idx}>
                          <Answers ans={item} theme={theme} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <div
            className={`p-6 border-t ${
              theme === "dark" ? "border-slate-700" : "border-slate-200"
            } transition-colors duration-300`}
          >
            <form onSubmit={handleAskQuestion} className="max-w-4xl mx-auto">
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Ask me anything..."
                  className={`w-full px-6 py-4 pr-24 ${
                    theme === "dark"
                      ? "bg-slate-800 text-slate-100 border-slate-700 placeholder-slate-500"
                      : "bg-white text-slate-900 border-slate-300 placeholder-slate-400"
                  } rounded-2xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm`}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={isLoading || !question.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <span className="flex items-center gap-1">
                      Send
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                      </svg>
                    </span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;