export default function RoundMayorMenor({ player, onGuess }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-xl font-bold">
        {player.name}, ¿Será mayor o menor que tu carta anterior?
      </h2>
      <div className="flex gap-4">
        <button
          onClick={() => onGuess("mayor")}
          className="px-4 py-2 bg-green-500 rounded"
        >
          Mayor
        </button>
        <button
          onClick={() => onGuess("menor")}
          className="px-4 py-2 bg-yellow-500 rounded"
        >
          Menor
        </button>
      </div>
    </div>
  );
}
