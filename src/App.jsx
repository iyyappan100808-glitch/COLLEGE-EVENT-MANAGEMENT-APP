import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Events from './pages/Events';
import CreateEvent from './pages/CreateEvent';
import Login from './pages/Login';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="bg-white dark:bg-black min-h-screen text-zinc-900 dark:text-white font-sans selection:bg-indigo-500 selection:text-white">
        {isLoggedIn && <Navbar userRole={userRole} onLogout={handleLogout} />}
        <Routes>
          <Route
            path="/login"
            element={
              isLoggedIn ? (
                <Navigate to="/" />
              ) : (
                <Login setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} />
              )
            }
          />
          <Route
            path="/"
            element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
          />
          <Route
            path="/events"
            element={isLoggedIn ? <Events /> : <Navigate to="/login" />}
          />
          <Route
            path="/create-event"
            element={
              isLoggedIn && userRole === 'faculty' ? (
                <CreateEvent />
              ) : isLoggedIn ? (
                <Navigate to="/events" />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
