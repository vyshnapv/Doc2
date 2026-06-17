import "./App.css";
import Sidebar from "./Components/SideBar/Sidebar";
import Dashboard from "./Components/Dashboard/Dashboard";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <Dashboard />
    </div>
  );
}

export default App;