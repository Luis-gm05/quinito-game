export default function RoundParImpar({ player, onGuess }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-xl font-bold">{player.name}, ¿Par o impar?</h2>
      <div className="flex gap-4">
        <button
          onClick={() => onGuess("par")}
          className="px-4 py-2 bg-blue-500 rounded"
        >
          Par
        </button>
        <button
          onClick={() => onGuess("impar")}
          className="px-4 py-2 bg-red-500 rounded"
        >
          Impar
        </button>
      </div>
    </div>
  );
}
