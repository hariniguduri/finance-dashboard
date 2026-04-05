import { useContext } from "react";
import { AppContext, AppProvider } from "./context/AppContext";
import Dashboard from "./pages/Dashboard";
import "./styles.css";

const AppContent = () => {
  const { theme } = useContext(AppContext);

  return (
    <div className={theme === "dark" ? "app dark" : "app"}>
      <Dashboard />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
