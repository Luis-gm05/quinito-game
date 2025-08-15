import { useState } from "react";

export default function Setup({ onStart }) {
  const [numPlayers, setNumPlayers] = useState(2);
  const [players, setPlayers] = useState(Array(2).fill({ name: "" }));

  const handleNumPlayersChange = (n) => {
    setNumPlayers(n);
    setPlayers(Array(n).fill({ name: "" }));
  };

  const handleNameChange = (i, value) => {
    const updated = [...players];
    updated[i] = { name: value };
    setPlayers(updated);
  };

  const startGame = () => {
    if (players.every(p => p.name.trim() !== "")) {
      onStart(players);
    }
  };

  return (
    <div className="flex flex-col h-screen p-4  text-black">
      <h1 className="text-xl font-bold mb-4">QUINITO</h1>

      {/* Selección de número de jugadores */}
      <div className="mb-4">
        <label className="block mb-1">Número de jugadores:</label>
        <input
          type="number"
          min="2"
          value={numPlayers}
          onChange={(e) => handleNumPlayersChange(Number(e.target.value))}
          className="w-full p-2 rounded text-black"
        />
      </div>

      {/* Lista de nombres con scroll */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {players.map((p, i) => (
          <input
            key={i}
            placeholder={`Jugador ${i + 1}`}
            value={p.name}
            onChange={(e) => handleNameChange(i, e.target.value)}
            className="w-full p-2 rounded text-black"
          />
        ))}
      </div>

      {/* Botón fijo al final */}
      <button
        onClick={startGame}
        className="mt-4 p-2 bg-yellow-500 text-black rounded"
      >
        Empezar
      </button>
    </div>
  );
}
