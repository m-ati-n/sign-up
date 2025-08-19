import React from 'react';
import Signup from './component/signup';
import Login from './component/Login';
import { Route, Routes, Navigate } from 'react-router-dom';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/Signup" replace />} />
      </Routes>
    </div>
  );
}

export default App;

