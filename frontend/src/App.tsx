import "./App.css";
import { useState } from "react";
import CreateDev from "./components/CreateDev";
import DevList from "./components/Devlist";

function App() {
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="app-container">
      <h1>Dynamik Dev Register</h1>

      <CreateDev onCreated={() => setRefresh(prev => prev + 1)} />
      <DevList refreshTrigger={refresh} />
    </div>
  );
}

export default App;
