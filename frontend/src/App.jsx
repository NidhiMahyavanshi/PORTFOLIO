import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import PortFolio from "./components/PortFolio";
import Experiance from "./components/Experiance";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast";
import Login from "./components/Login";
import { clearStoredAuth, getStoredAuth } from "./utils/auth";

function App() {
  const [auth, setAuth] = useState(() => getStoredAuth());
  const [homeData, setHomeData] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const isAdmin = Boolean(auth?.token);

  const handleLogout = () => {
    clearStoredAuth();
    setAuth(null);
  };

  return (
    <>
      <Toaster />

      {showLogin && !isAdmin && (
        <Login
          onCancel={() => setShowLogin(false)}
          onLogin={(nextAuth) => {
            setAuth(nextAuth);
            setShowLogin(false);
          }}
        />
      )}

      <Navbar
        onAdminLogin={!isAdmin ? () => setShowLogin(true) : undefined}
        onLogout={isAdmin ? handleLogout : undefined}
        homeData={homeData}
      />
      <Home isAdmin={isAdmin} onHomeChange={setHomeData} />
      <About isAdmin={isAdmin} />
      <PortFolio isAdmin={isAdmin} />
      <Experiance isAdmin={isAdmin} />
      <Contact />
      <Footer isAdmin={isAdmin} />
    </>
  );
}

export default App;
