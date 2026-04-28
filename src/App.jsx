import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Base from "./shared/components/Base";
import Login from "./features/auth/pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Layout wraps all pages */}
        <Route path="/" element={<Base />}>
          <Route index element={<Login />} />
          <Route path="login" element={<Login />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App
