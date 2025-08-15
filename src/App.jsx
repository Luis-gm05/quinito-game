import { useState } from "react";
import Setup from "./pages/Setup";
import Game from "./pages/Game";

export default function App() {
  const [playerNames, setPlayerNames] = useState(null);

  if (!playerNames) {
    return <Setup onStart={setPlayerNames} />;
  }

  return <Game playerNames={playerNames} />;
}
