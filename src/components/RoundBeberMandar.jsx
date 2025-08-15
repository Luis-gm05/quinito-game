import { useState } from "react";

export default function RoundBeberMandar({
  player,
  players = [],
  activePlayers = [],
  onChoice,
  currentCard
}) {
  const [selectedTargets, setSelectedTargets] = useState({});

  if (!player || !players || !Array.isArray(players) || !Array.isArray(activePlayers) || !onChoice) {
    return <div className="text-red-500">Error: Props faltantes en RoundBeberMandar</div>;
  }

  const handleBeber = () => onChoice(player.id, null, "beber");
  const handleMandar = () => onChoice(player.id, null, "mandar");

  const handleMandarTarget = (activePlayerId) => {
    const targetId = selectedTargets[activePlayerId];
    if (targetId !== undefined && targetId !== null) {
      onChoice(activePlayerId, targetId, "mandar");
      setSelectedTargets(prev => ({ ...prev, [activePlayerId]: null }));
    }
  };

  const setTargetForPlayer = (activePlayerId, targetId) => {
    setSelectedTargets(prev => ({ ...prev, [activePlayerId]: targetId }));
  };

  // Si hay jugadores activos, mostrar la interfaz para que cada uno elija
  if (activePlayers.length > 0 && currentCard) {
    return (
      <div className="flex flex-col items-center gap-6">
        <h2 className="text-xl font-bold text-center">
          Carta: {currentCard.value} {currentCard.symbol}
        </h2>
        
        <div className="text-lg text-center">
          Los siguientes jugadores tienen esta carta y deben elegir a quién mandar beber:
        </div>

        <div className="space-y-6 w-full">
          {activePlayers.map(activePlayerId => {
            const activePlayer = players.find(p => p.id === activePlayerId);
            if (!activePlayer) return null;

            const cardCount = activePlayer.hand.filter(c => c.value === currentCard.value).length;
            if (cardCount === 0) return null;

            return (
              <div key={`${activePlayerId}-${cardCount}`} className="border-2 border-yellow-400 p-4 rounded-lg bg-green-800">
                <h3 className="text-lg font-bold text-yellow-400 mb-3">
                  {activePlayer.name} - Tienes {cardCount} carta(s) de valor {currentCard.value}
                </h3>
                
                <div className="text-center mb-3">Elige a quién mandar beber:</div>
                
                <div className="flex flex-wrap gap-2 justify-center mb-3">
                  {players
                    .filter((p) => p.id !== activePlayerId)
                    .map((p) => (
                      <button
                        key={`${activePlayerId}-${p.id}`}
                        onClick={() => setTargetForPlayer(activePlayerId, p.id)}
                        className={`px-3 py-2 rounded hover:bg-yellow-600 ${
                          selectedTargets[activePlayerId] === p.id ? "bg-yellow-500" : "bg-yellow-400"
                        }`}
                      >
                        {p.name}
                      </button>
                    ))}
                </div>
                
                <div className="text-center">
                  <button
                    onClick={() => handleMandarTarget(activePlayerId)}
                    disabled={selectedTargets[activePlayerId] === undefined || selectedTargets[activePlayerId] === null}
                    className="px-4 py-2 bg-green-500 rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    {activePlayer.name} manda beber (quedan {cardCount})
                  </button>
                </div>
              </div>
            );
          }).filter(Boolean)}
        </div>
      </div>
    );
  }

  // Turno normal: elegir Beber o Mandar antes de sacar carta
  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-xl font-bold">{player.name}, ¿Beber o Mandar?</h2>
      
      <div className="flex gap-4">
        <button
          onClick={handleBeber}
          className="px-4 py-2 bg-red-500 rounded hover:bg-red-600"
        >
          Beber
        </button>
        <button
          onClick={handleMandar}
          className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600"
        >
          Mandar
        </button>
      </div>
    </div>
  );
}
