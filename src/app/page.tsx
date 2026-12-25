"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Message = {
  id: number;
  role: "assistant" | "user";
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [isWaiting, setIsWaiting] = useState(false);
  const nextId = useRef(0);
  const endOfMessages = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessages.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isWaiting]);

  useEffect(() => {
    if (!isWaiting) return;

    const timer = window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          content: "وصلتني رسالتك! أنا هنا لمساعدتك. أخبرني بالمزيد.",
        },
      ]);
      setIsWaiting(false);
    }, 1400);

    return () => window.clearTimeout(timer);
  }, [isWaiting]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();

    if (!content || isWaiting) return;

    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: "user", content },
    ]);
    setDraft("");
    setIsWaiting(true);
  }

  return (
    <main className="chat-shell" dir="rtl">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon" aria-hidden="true">
            🧬
          </span>
          <span className="brand-name">DNA</span>
        </div>
        <span className="online-status">
          <span className="status-dot" aria-hidden="true" />
          جاهز للمساعدة
        </span>
      </header>

      <section className="conversation" aria-label="المحادثة">
        <div className="messages">
          {messages.length === 0 ? (
            <div className="welcome">
              <span className="welcome-icon" aria-hidden="true">
                🧬
              </span>
              <p className="eyebrow">مرحبًا، أنا DNA</p>
              <h1>كيف أقدر أساعدك اليوم؟</h1>
              <p className="welcome-copy">
                اكتب سؤالك أو فكرتك، ونبدأ سوا.
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <article
                className={`message message-${message.role}`}
                key={message.id}
              >
                {message.role === "assistant" && (
                  <span className="message-avatar" aria-hidden="true">
                    🧬
                  </span>
                )}
                <p>{message.content}</p>
              </article>
            ))
          )}

          {isWaiting && (
            <div
              className="typing-indicator"
              role="status"
              aria-label="جارٍ تجهيز الرد"
            >
              <span className="message-avatar" aria-hidden="true">
                🧬
              </span>
              <span className="typing-wave" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
          )}
          <div ref={endOfMessages} />
        </div>

        <div className="composer-wrap">
          <form className="composer" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="message">
              اكتب رسالتك
            </label>
            <textarea
              id="message"
              rows={1}
              placeholder="اكتب رسالتك هنا..."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
            />
            <button
              className="send-button"
              type="submit"
              aria-label="إرسال الرسالة"
              disabled={!draft.trim() || isWaiting}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 2 11 13" />
                <path d="m22 2-7 20-4-9-9-4Z" />
              </svg>
            </button>
          </form>
          <p className="composer-hint">Enter للإرسال · Shift + Enter لسطر جديد</p>
        </div>
      </section>
    </main>
  );
}
