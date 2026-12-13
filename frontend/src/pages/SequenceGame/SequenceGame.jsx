import { useEffect, useRef, useState } from "react";
import Header from "../../components/common/Header.jsx";

export default function SequenceGame({ onBack, styles }) {
  const COLORS = [
    { id: "red", symbol: "🔴", label: "Red" },
    { id: "blue", symbol: "🔵", label: "Blue" },
    { id: "green", symbol: "🟢", label: "Green" },
    { id: "yellow", symbol: "🟡", label: "Yellow" },
  ];

  const [phase, setPhase] = useState("ready");
  const [message, setMessage] = useState(
    "Press Show Sequence to begin."
  );

  const [roundSequence, setRoundSequence] = useState([]);
  const [userSequence, setUserSequence] = useState([]);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(3);

  const timerRef = useRef(null);

  // Clear pending timers when the component is removed.
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Start a new random sequence.
  const startSequence = () => {
    if (phase !== "ready") return;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const nextSequence = Array.from(
      { length: level },
      () => {
        const randomIndex = Math.floor(
          Math.random() * COLORS.length
        );

        return COLORS[randomIndex].id;
      }
    );

    setRoundSequence(nextSequence);
    setUserSequence([]);
    setPhase("showing");
    setMessage("Remember the colours carefully...");

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;

      setPhase("input");
      setMessage("Now repeat the sequence in the correct order.");
    }, 2000);
  };

  // Finish the current round and prepare for another attempt.
  const finishRound = (correct) => {
    setPhase("feedback");

    setMessage(
      correct
        ? "Excellent! You remembered the sequence correctly! 🎉"
        : "Good try! Let's practice once more. 💙"
    );

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;

      setUserSequence([]);
      setPhase("ready");

      setMessage(
        "Press Show Sequence when you are ready."
      );
    }, 1200);
  };

  // Handle the user's colour selection.
  const selectColor = (colorId) => {
    if (phase !== "input") return;

    const nextUserSequence = [
      ...userSequence,
      colorId,
    ];

    setUserSequence(nextUserSequence);

    const currentIndex = nextUserSequence.length - 1;

    // Check the selected colour immediately.
    if (roundSequence[currentIndex] !== colorId) {
      finishRound(false);
      return;
    }

    // Check whether the complete sequence was remembered.
    if (nextUserSequence.length === roundSequence.length) {
      setScore((previousScore) => previousScore + 1);

      // Increase difficulty after a successful round.
      setLevel((previousLevel) =>
        Math.min(previousLevel + 1, 8)
      );

      finishRound(true);
      return;
    }

    setMessage("Correct so far! Keep going. 💙");
  };

  const sequenceLength = roundSequence.length || level;

  return (
    <div style={styles.page}>
      <Header
        styles={styles}
        onBack={onBack}
        backLabel="Games"
      />

      <main style={styles.gameContainer}>
        <div style={styles.gameHeader}>
          <p style={styles.eyebrow}>MEMORY TRAINING</p>

          <h1 style={styles.pageTitle}>
            Sequence Challenge 🔢
          </h1>

          <p style={styles.subtitle}>
            {message}
          </p>
        </div>

        <div style={styles.sequenceScore}>
          Score: <strong>{score}</strong>
          {" | "}
          Level: <strong>{level}</strong>
        </div>

        {/* Sequence display */}
        <div style={styles.sequenceDisplay}>
          {Array.from(
            { length: sequenceLength },
            (_, index) => {
              const color = COLORS.find(
                (item) => item.id === roundSequence[index]
              );

              return (
                <div
                  key={index}
                  style={{
                    ...styles.sequenceCircle,
                    opacity: phase === "showing" ? 1 : 0.45,
                  }}
                >
                  {phase === "showing" && color
                    ? color.symbol
                    : "?"}
                </div>
              );
            }
          )}
        </div>

        {/* Start sequence button */}
        <button
          type="button"
          style={{
            ...styles.primaryButton,
            opacity: phase === "ready" ? 1 : 0.6,
            cursor: phase === "ready" ? "pointer" : "not-allowed",
          }}
          onClick={startSequence}
          disabled={phase !== "ready"}
        >
          {phase === "showing"
            ? "Remember..."
            : phase === "input"
              ? "Repeat the Sequence"
              : phase === "feedback"
                ? "Get Ready..."
                : "Show Sequence"}
        </button>

        <h3 style={styles.chooseTitle}>
          Repeat the sequence
        </h3>

        {/* Colour selection buttons */}
        <div style={styles.colorGrid}>
          {COLORS.map((color) => (
            <button
              key={color.id}
              type="button"
              style={{
                ...styles.colorButton,
                opacity: phase === "input" ? 1 : 0.5,
                cursor: phase === "input"
                  ? "pointer"
                  : "not-allowed",
              }}
              onClick={() => selectColor(color.id)}
              disabled={phase !== "input"}
              aria-label={`Choose ${color.label}`}
            >
              {color.symbol}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}