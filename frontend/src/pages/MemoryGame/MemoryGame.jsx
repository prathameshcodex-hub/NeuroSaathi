import { useState } from "react";
import Header from "../../components/common/Header.jsx";
import Button from "../../components/common/Button.jsx";

export default function MemoryGame({ onBack, styles }) {
  const symbols = ["🍎", "🌸", "⭐", "🦋"];

  const createCards = () =>
    [...symbols, ...symbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({
        id: index,
        symbol,
        flipped: false,
        matched: false,
      }));

  const [cards, setCards] = useState(createCards);
  const [selected, setSelected] = useState([]);
  const [moves, setMoves] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleCardClick = (index) => {
    if (selected.length === 2) return;
    if (cards[index].flipped || cards[index].matched) return;

    const updatedCards = cards.map((card, cardIndex) =>
      cardIndex === index
        ? { ...card, flipped: true }
        : card
    );

    const updatedSelected = [...selected, index];

    setCards(updatedCards);
    setSelected(updatedSelected);

    if (updatedSelected.length === 2) {
      setMoves((value) => value + 1);

      const [first, second] = updatedSelected;

      if (updatedCards[first].symbol === updatedCards[second].symbol) {
        const matchedCards = updatedCards.map((card, cardIndex) =>
          cardIndex === first || cardIndex === second
            ? { ...card, matched: true }
            : card
        );

        setCards(matchedCards);
        setSelected([]);

        if (matchedCards.every((card) => card.matched)) {
          setCompleted(true);
        }
      } else {
        setTimeout(() => {
          setCards((current) =>
            current.map((card, cardIndex) =>
              cardIndex === first || cardIndex === second
                ? { ...card, flipped: false }
                : card
            )
          );

          setSelected([]);
        }, 700);
      }
    }
  };

  const restart = () => {
    setCards(createCards());
    setSelected([]);
    setMoves(0);
    setCompleted(false);
  };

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
            Memory Match 🧠
          </h1>

          <p style={styles.subtitle}>
            Find all matching pairs.
          </p>
        </div>

        <div style={styles.scoreRow}>
          <div style={styles.scoreBox}>
            <span>Moves</span>
            <strong>{moves}</strong>
          </div>

          <div style={styles.scoreBox}>
            <span>Pairs</span>
            <strong>
              {cards.filter((card) => card.matched).length / 2}/4
            </strong>
          </div>
        </div>

        {completed && (
          <div style={styles.successCard}>
            <div style={styles.successEmoji}>🎉</div>

            <h2 style={styles.successTitle}>
              Well Done!
            </h2>

            <p style={styles.successText}>
              You completed the Memory Match activity in {moves} moves.
            </p>

            <Button
              styles={styles}
              variant="primary"
              onClick={restart}
            >
              Play Again
            </Button>
          </div>
        )}

        {!completed && (
          <div style={styles.memoryGrid}>
            {cards.map((card, index) => (
              <button
                type="button"
                key={card.id}
                aria-label={
                  card.flipped || card.matched
                    ? `Card ${index + 1}: ${card.symbol}`
                    : `Reveal card ${index + 1}`
                }
                style={{
                  ...styles.memoryCard,
                  ...(card.flipped || card.matched
                    ? styles.memoryCardFlipped
                    : {}),
                }}
                onClick={() => handleCardClick(index)}
                disabled={card.matched || selected.length === 2}
              >
                {card.flipped || card.matched ? card.symbol : "?"}
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}