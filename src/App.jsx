import "./App.css";

import Player from "./Components/Player.jsx";
import { players } from "./Components/Player.js";
import PlayersList from "./Components/PlayersList.jsx";

function App() {
  console.log(players);
  return (
    <div>
      <h1 className="text-center my-4">Football Players</h1>
      <PlayersList />
    </div>
  );
}

export default App;
