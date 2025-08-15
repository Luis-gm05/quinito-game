export default function RoundEntre({ player, onGuess }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-xl font-bold">
        {player.name}, ¿Estará entre tus dos cartas?
      </h2>
      <div className="flex gap-4">
        <button
          onClick={() => onGuess(true)}
          className="px-4 py-2 bg-purple-500 rounded"
        >
          Sí
        </button>
        <button
          onClick={() => onGuess(false)}
          className="px-4 py-2 bg-orange-500 rounded"
        >
          No
        </button>
      </div>
    </div>
  );
}
