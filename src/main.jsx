import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Wrap App with Context Provider if needed
import { UserContext } from "./App.jsx"; // if you export it from App.jsx

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UserContext.Provider value="Alice">
      <App />
    </UserContext.Provider>
  </React.StrictMode>
);
