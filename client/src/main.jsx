import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import { AppProvider } from "./context/AppContext.jsx";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY || PUBLISHABLE_KEY === "your-clerk-publishable-key" || !PUBLISHABLE_KEY.startsWith("pk_")) {
  createRoot(document.getElementById("root")).render(
    <div style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      background: "#111827",
      color: "#fff",
      fontFamily: "system-ui, sans-serif",
      textAlign: "center",
      padding: "24px",
    }}>
      <div>
        <h1 style={{ marginBottom: "12px" }}>BookNow setup required</h1>
        <p>Add a valid Clerk publishable key to <code>client/.env</code>, then restart Vite.</p>
        <pre style={{ marginTop: "16px", color: "#fbbf24" }}>
          VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
        </pre>
      </div>
    </div>
  );
} else {
  createRoot(document.getElementById("root")).render(
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <BrowserRouter>
        <AppProvider>
          <App />
        </AppProvider>
      </BrowserRouter>
    </ClerkProvider>
  );
}
