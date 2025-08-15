import { useState } from "react";
import { generateDeck, shuffle } from "../utils/deck";
import Hand from "../components/Hand";
import RoundParImpar from "../components/RoundParImpar";
import RoundMayorMenor from "../components/RoundMayorMenor";
import RoundEntre from "../components/RoundEntre";
import RoundPalo from "../components/RoundPalo";
import RoundBeberMandar from "../components/RoundBeberMandar";

export default function Game({ playerNames }) {
  const [players, setPlayers] = useState(
    playerNames.map((name, i) => ({
      id: i,
      name: typeof name === "string" ? name : name.name || `Player ${i + 1}`,
      hand: [],
    }))
  );

  const [deck, setDeck] = useState(shuffle(generateDeck()));
  const [roundType, setRoundType] = useState(0); // 0-3 normales, 4 Beber/Mandar
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [beberMandarRound, setBeberMandarRound] = useState(1);
  const [currentCard, setCurrentCard] = useState(null);
  const [activeMandarPlayers, setActiveMandarPlayers] = useState([]);
  const [playerChoice, setPlayerChoice] = useState(null); // "beber" o "mandar"

  const currentPlayer = players[currentPlayerIndex];

  const nextTurn = () => {
    if (roundType < 4) {
      if (currentPlayerIndex + 1 < players.length) {
        setCurrentPlayerIndex(currentPlayerIndex + 1);
      } else {
        setCurrentPlayerIndex(0);
        setRoundType(roundType + 1);
      }
    } else if (roundType === 4) {
      if (activeMandarPlayers.length > 0) return;

      if (currentPlayerIndex + 1 < players.length) {
        setCurrentPlayerIndex(currentPlayerIndex + 1);
      } else {
        if (beberMandarRound === 1) {
          setBeberMandarRound(2);
          setCurrentPlayerIndex(0);
        } else {
          setRoundType(5); // fin del juego
        }
      }
      setCurrentCard(null);
      setPlayerChoice(null);
    }
  };

  const dealCard = (guess) => {
    const card = deck[0];
    let success = false;

    if (roundType === 0)
      success =
        (guess === "par" && card.value % 2 === 0) ||
        (guess === "impar" && card.value % 2 !== 0);
    else if (roundType === 1) {
      const prev = currentPlayer.hand[0].value;
      success =
        (guess === "mayor" && card.value > prev) ||
        (guess === "menor" && card.value < prev);
    } else if (roundType === 2) {
      const vals = currentPlayer.hand.map((c) => c.value);
      const min = Math.min(...vals);
      const max = Math.max(...vals);
      success = guess
        ? card.value > min && card.value < max
        : !(card.value > min && card.value < max);
    } else if (roundType === 3) success = guess === card.suit;

    const cardName = `${card.value} ${card.symbol}`;
    alert(
      success
        ? `${cardName}  ${currentPlayer.name} eliges quién bebe`
        : `${cardName}  ${currentPlayer.name} te toca beber`
    );

    setPlayers(
      players.map((p) =>
        p.id === currentPlayer.id ? { ...p, hand: [...p.hand, card] } : p
      )
    );
    setDeck(deck.slice(1));
    nextTurn();
  };

  const handleBeberMandar = (playerId, targetId, choice) => {
    // Primer paso: jugador elige "beber" o "mandar" y se saca carta
    if (!currentCard && !playerChoice) {
      const card = deck[0];
      setCurrentCard(card);
      setPlayerChoice(choice);
      setDeck(deck.slice(1));

      const playersWithCard = players.filter((p) =>
        p.hand.some((c) => c.value === card.value)
      );

      if (playersWithCard.length === 0) {
        alert(`Carta: ${card.value} ${card.symbol}. Nadie tiene esta carta, se pasa al siguiente.`);
        nextTurn();
        return;
      }

      if (choice === "beber") {
        playersWithCard.forEach((p) => {
          const count = p.hand.filter((c) => c.value === card.value).length;
          alert(`${p.name} bebe ${count} vez/veces por tener el ${card.value}`);
        });
        nextTurn();
      } else if (choice === "mandar") {
        const playersWithCardIds = playersWithCard.map((p) => p.id);
        setActiveMandarPlayers(playersWithCardIds);
        alert(`Carta: ${card.value} ${card.symbol}. Los jugadores que tienen esta carta deben elegir a quién mandar beber.`);
      }
      return;
    }

    // Segundo paso: jugador con la carta elige a quién mandar beber
    if (playerChoice === "mandar" && targetId !== null) {
      const playerObj = players.find((p) => p.id === playerId);
      const targetObj = players.find((p) => p.id === targetId);
      if (!playerObj || !targetObj) return;

      const cardIndex = playerObj.hand.findIndex(c => c.value === currentCard.value);
      if (cardIndex === -1) return;

      const cardToGive = playerObj.hand[cardIndex];

      alert(`${playerObj.name} manda beber a ${targetObj.name} con 1 carta de valor ${cardToGive.value}`);

      const updatedPlayers = players.map((p) => {
        if (p.id === playerId) {
          const newHand = [...p.hand];
          newHand.splice(cardIndex, 1);
          return { ...p, hand: newHand };
        } else if (p.id === targetId) {
          return { ...p, hand: [...p.hand, cardToGive] };
        }
        return p;
      });

      setPlayers(updatedPlayers);

      const stillHasCard = updatedPlayers.find((p) => p.id === playerId)?.hand.some(c => c.value === currentCard.value);

      setActiveMandarPlayers((prev) => {
        const newActive = stillHasCard ? prev : prev.filter((id) => id !== playerId);
        if (newActive.length === 0) {
          setTimeout(() => {
            setCurrentCard(null);
            setPlayerChoice(null);
            nextTurn();
          }, 50);
        }
        return newActive;
      });
    }
  };

  const renderRound = () => {
    if (roundType === 0)
      return <RoundParImpar player={currentPlayer} onGuess={dealCard} />;
    if (roundType === 1)
      return <RoundMayorMenor player={currentPlayer} onGuess={dealCard} />;
    if (roundType === 2)
      return <RoundEntre player={currentPlayer} onGuess={dealCard} />;
    if (roundType === 3)
      return <RoundPalo player={currentPlayer} onGuess={dealCard} />;
    if (roundType === 4)
      return (
        <RoundBeberMandar
          player={currentPlayer}
          players={players}
          activePlayers={activeMandarPlayers}
          onChoice={handleBeberMandar}
          currentCard={currentCard}
        />
      );
    return <h2 className="text-2xl text-center">Fin del juego</h2>;
  };

  return (
    <div className="h-screen flex flex-col bg-green-700 text-white p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Ronda {roundType + 1}{" "}
        {roundType === 4 ? `(Beber/Mandar ${beberMandarRound}/2)` : ""}
      </h1>

      {roundType === 4 && (
        <div className="text-xs bg-black bg-opacity-50 p-2 mb-2">
          Jugadores activos: {activeMandarPlayers.length > 0 ? activeMandarPlayers.join(", ") : "Ninguno"}
          {currentCard && ` | Carta actual: ${currentCard.value}`}
          {playerChoice && ` | Elección: ${playerChoice}`}
        </div>
      )}

      <div className="mb-4">{renderRound()}</div>

      <div className="flex-1 overflow-y-auto space-y-4">
        {players.map((p) => (
          <div key={p.id}>
            <h3
              className={`${
                p.id === currentPlayer.id ? "font-bold underline" : ""
              } ${activeMandarPlayers.includes(p.id) ? "text-yellow-400" : ""}`}
            >
              {String(p.name)} {activeMandarPlayers.includes(p.id) ? "(Debe elegir)" : ""}
            </h3>
            <div className="flex gap-2 overflow-x-auto py-2">
              <Hand cards={p.hand} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
