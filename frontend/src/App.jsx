import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import Dashboard from "./pages/Dashboard";
import ProjectPage from "./pages/ProjectPage.jsx";
import { setUserData } from "./redux/userSlice.js";
import { me } from "./apiCalls/me.js";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    let active = true;

    const loadUser = async () => {
      try {
        const data = await me();
        if (active) {
          dispatch(setUserData(data));
        }
      } catch {
        if (active) {
          dispatch(setUserData(null));
        }
      }
    };

    loadUser();

    return () => {
      active = false;
    };
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/project/:id" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;