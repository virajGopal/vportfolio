import { useEffect, useRef, useState, type FormEvent } from "react";

export function ConnectFlightPill() {
  const [value, setValue] = useState("");
  const [phase, setPhase] = useState<"idle" | "launching" | "sent">("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (phase !== "idle") return;

    if (!value.trim()) {
      inputRef.current?.focus();
      return;
    }

    setPhase("launching");

    const settleTimer = window.setTimeout(() => {
      setPhase("sent");
    }, 620);

    const resetTimer = window.setTimeout(() => {
      setPhase("idle");
      setValue("");
    }, 620 + 1900);

    timersRef.current = [settleTimer, resetTimer];
  };

  const pillClass =
    phase === "sent"
      ? "flight-pill launching sent"
      : phase === "launching"
      ? "flight-pill launching"
      : "flight-pill";

  return (
    <div className="flight-slot">
      <form
        className={pillClass}
        onSubmit={handleSubmit}
        autoComplete="off"
      >
        <div className="flight-input-wrap">
          <input
            ref={inputRef}
            className="flight-input"
            type="text"
            name="message"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Let's Connect"
            aria-label="Send a quick message"
          />
          <svg
            className="flight-plane-glyph"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 2 11 13" />
            <path d="M22 2 15 22 11 13 2 9z" />
          </svg>
        </div>

        <button
          className="flight-btn"
          type="submit"
          aria-label={phase === "sent" ? "Message sent" : "Send message"}
        >
          <svg
            className="icon-plane"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 2 11 13" />
            <path d="M22 2 15 22 11 13 2 9z" />
          </svg>
          <svg
            className="icon-tick"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </button>
      </form>
    </div>
  );
}
