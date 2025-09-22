import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { AppProvider } from "./components/context";

import "./App.css";

function App() {
  return (
    <AppProvider>
      <Navbar />
      <div className="app-container">
        <div className="sidebar-app-container">
          <Sidebar />
        </div>
        <div className="dashboard-app-container">
          <Dashboard />
        </div>
      </div>
    </AppProvider>
  );
}

export default App;
