import React from "react";
import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashborad from "./components/Dashboard";
import { useAuthStore } from "./store/useAuthStore.jsx";
import { Navigate } from "react-router-dom";
function App() {
  const { isAuthenticated } = useAuthStore();
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={!isAuthenticated ? <Register /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/dashboard"
          element={isAuthenticated ? <Dashborad /> : <Navigate to="/login" />}
        />
      </Routes>
      <Toaster
        toastOptions={{
          className:
            "bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg",
        }}
      />
    </>
  );
}

export default App;
