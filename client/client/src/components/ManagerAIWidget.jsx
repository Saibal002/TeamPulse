
import { useEffect, useRef, useState } from "react";
import { sendManagerAIMessage } from "../services/api";
import "../styles/ManagerAIWidget.css";

const suggestions = [
  "Who hasn't been reviewed this month?",
  "Show employees with an average score below 3.",
  "Which employees have declining performance?",
];

export default function ManagerAIWidget() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hey! I'm TeamPulse AI. Ask me anything about your employees, reviews, scores or team performance.",
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    try {
      const savedUser = JSON.parse(
        sessionStorage.getItem("teampulse_user")
      );

      if (savedUser?.role === "manager") {
        setUser(savedUser);
      }
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading, open]);

  const sendMessage = async (text = question) => {
    const trimmed = text.trim();

    if (!trimmed || loading || !user) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: trimmed },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const result = await sendManagerAIMessage(
        user.id,
        trimmed
      );

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: result.answer,
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            error.message || "Unable to connect to TeamPulse AI.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage();
  };

  if (!user) return null;

  return (
    <div className="tp-ai-widget">
      {open && (
        <section className="tp-ai-window">
          <header className="tp-ai-header">
            <div className="tp-ai-brand">
              <div className="tp-ai-brand-icon">✦</div>
              <div>
                <h3>TeamPulse AI</h3>
                <span>
                  <i /> Your performance assistant
                </span>
              </div>
            </div>

            <button
              className="tp-ai-close"
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </header>

          <div className="tp-ai-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`tp-ai-message ${
                  message.role === "user"
                    ? "tp-ai-user"
                    : "tp-ai-assistant"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="tp-ai-message-icon">✦</div>
                )}

                <div className="tp-ai-bubble">
                  {message.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="tp-ai-message tp-ai-assistant">
                <div className="tp-ai-message-icon">✦</div>
                <div className="tp-ai-bubble tp-ai-loading">
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="tp-ai-suggestions">
              <span>Try asking</span>

              {suggestions.map((item) => (
                <button
                  type="button"
                  key={item}
                  disabled={loading}
                  onClick={() => sendMessage(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          <form
            className="tp-ai-input-area"
            onSubmit={handleSubmit}
          >
            <input
              value={question}
              onChange={(event) =>
                setQuestion(event.target.value)
              }
              placeholder="Ask about TeamPulse..."
              maxLength={1000}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading || !question.trim()}
              aria-label="Send message"
            >
              ➤
            </button>
          </form>

          <footer className="tp-ai-footer">
            Answers are based on TeamPulse data only.
          </footer>
        </section>
      )}

      <button
        type="button"
        className={`tp-ai-launcher ${open ? "tp-ai-active" : ""}`}
        onClick={() => setOpen((previous) => !previous)}
        aria-label={open ? "Close TeamPulse AI" : "Open TeamPulse AI"}
        title="TeamPulse AI Assistant"
      >
        {open ? "×" : "✦"}
      </button>
    </div>
  );
}
