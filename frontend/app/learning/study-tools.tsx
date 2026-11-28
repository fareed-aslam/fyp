"use client";

import { useEffect, useState } from "react";
import { TimerReset } from "lucide-react";
import { flashcards } from "./flashcards";

const sessionLength = 600;

function secondsUntil(deadline: number) {
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}

export function RecallTimer() {
  const [remaining, setRemaining] = useState(sessionLength);
  const [deadline, setDeadline] = useState<number | null>(null);

  useEffect(() => {
    if (deadline === null) return;
    const interval = window.setInterval(() => {
      const seconds = secondsUntil(deadline);
      setRemaining(seconds);
      if (seconds === 0) setDeadline(null);
    }, 200);
    return () => window.clearInterval(interval);
  }, [deadline]);

  const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
  const seconds = String(remaining % 60).padStart(2, "0");

  return <section className="study-timer" aria-labelledby="timer-heading">
    <h2 id="timer-heading"><TimerReset size={17} /> Recall session timer</h2>
    <p className="study-time" role="timer">{minutes}:{seconds}</p>
    {remaining === 0 && <p className="lesson-note" role="status">Time is up. Try recalling the framework from memory.</p>}
    <div className="study-actions">
      <button className="button button-small button-primary" type="button" disabled={deadline !== null || remaining === 0} onClick={() => setDeadline(Date.now() + remaining * 1000)}>Start</button>
      <button className="button button-small button-outline" type="button" disabled={deadline === null} onClick={() => {
        if (deadline !== null) setRemaining(secondsUntil(deadline));
        setDeadline(null);
      }}>Pause</button>
      <button className="button button-small button-outline" type="button" onClick={() => {
        setDeadline(null);
        setRemaining(sessionLength);
      }}>Reset</button>
    </div>
  </section>;
}

export function RecallDeck() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState<Set<number>>(() => new Set());
  const card = flashcards[index];
  const isRevealed = revealed.has(index);

  function move(offset: number) {
    setIndex((current) => (current + offset + flashcards.length) % flashcards.length);
  }

  function toggleAnswer() {
    setRevealed((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return <div className="recall-deck">
    <div className="recall-progress"><strong>Card {index + 1} of {flashcards.length}</strong><span role="status">Revealed: {revealed.size} of {flashcards.length}</span></div>
    <div className="recall-card">
      <div className="recall-label">Prompt</div>
      <h3 aria-live="polite">{card.question}</h3>
      <button className="button button-primary" type="button" aria-expanded={isRevealed} aria-controls="recall-answer" onClick={toggleAnswer}>{isRevealed ? "Hide answer" : "Reveal answer"}</button>
      <div className="recall-answer" id="recall-answer" hidden={!isRevealed}><strong>Answer</strong><p>{card.answer}</p></div>
    </div>
    <div className="recall-controls">
      <button className="button button-small button-outline" type="button" onClick={() => move(-1)}>Previous</button>
      <div className="recall-dots" aria-hidden="true">{flashcards.map((entry, position) => <span key={entry.question} data-current={index === position} data-seen={revealed.has(position)} />)}</div>
      <button className="button button-small button-outline" type="button" onClick={() => move(1)}>Next</button>
    </div>
  </div>;
}
