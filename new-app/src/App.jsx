// import { useState } from 'react';
// import './App.css';
// import LoginPage from './components/pages/Login';
// import Dashboard from './components/pages/Dashboard';

// function getStoredUser() {
//   const token =
//     localStorage.getItem('token') || sessionStorage.getItem('token');
//   if (!token) return null;

//   const rawUser =
//     localStorage.getItem('user') || sessionStorage.getItem('user');
//   if (!rawUser) return null;

//   try {
//     return JSON.parse(rawUser);
//   } catch {
//     return null;
//   }
// }

// function App() {
//   const [user, setUser] = useState(() => getStoredUser());

//   const handleAuthSuccess = (data) => {
//     if (data?.user) {
//       setUser(data.user);
//     } else {
//       setUser(getStoredUser());
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     sessionStorage.removeItem('token');
//     sessionStorage.removeItem('user');
//     setUser(null);
//   };

//   return user ? (
//     <Dashboard user={user} onLogout={handleLogout} />
//   ) : (
//     <LoginPage onAuthSuccess={handleAuthSuccess} />
//   );
// }

// export default App;



import { useEffect, useState } from "react";
import Dashboard from "./components/pages/Dashboard";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import Vehicle from "./components/pages/Vehicle";
import LoginPage from "./components/pages/Login";
import AdminDashboard from "../admin-pannel/Dashboard";


function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  if (pathname === "/about") {
    return <About />;
  }

  if (pathname === "/contact") {
    return <Contact />;
  }

  if (pathname === "/vehicles") {
    return <Vehicle />;
  }

  if (pathname === "/admin-pannel") {
    return <AdminDashboard />;
  }

  if (pathname === "/login") {
    return (
      <LoginPage
        onAuthSuccess={() => {
          window.history.pushState({}, "", "/");
          setPathname("/");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  return <Dashboard />;
}

export default App;