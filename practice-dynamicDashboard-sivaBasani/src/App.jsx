

import React from "react";
import DynamicDashboard from "./DynamicDashboard";
import "./App.css";  // Import the CSS file for all styles

// App component acts as the main wrapper for the dashboard
const App = () => {
  return (
    <div className="app-container">
      <h2>My Dynamic Dashboard</h2>
      <DynamicDashboard />
    </div>
  );
};

export default App;
