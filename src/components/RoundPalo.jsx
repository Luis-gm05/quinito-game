import { suits } from "../utils/deck";

export default function RoundPalo({ player, onGuess }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-xl font-bold">
        {player.name}, ¿Qué palo crees que saldrá?
      </h2>
      <div className="flex gap-2 flex-wrap justify-center">
        {suits.map(s => (
          <button
            key={s.name}
            onClick={() => onGuess(s.name)}
            className="px-4 py-2 bg-pink-500 rounded"
          >
            {s.symbol} {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
