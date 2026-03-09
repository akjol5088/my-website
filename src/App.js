import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";

export default function App() {
  const [user, setUser] = useState(null);
  if (user) return <Dashboard user={user} onLogout={() => setUser(null)} />;
  return <Login onLogin={setUser} />;
}