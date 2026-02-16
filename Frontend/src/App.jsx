import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/loginpage';
import SignUpPage from './pages/signUpPage';
import WelcomePage from './pages/welcomePage';
import PublicRoomsPage from './pages/RoomsPage';
import ProtectedRoute from './components/ProtectedRoute';
import HallRoom from './pages/hallPage';

import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<WelcomePage/>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/public" element={<ProtectedRoute><PublicRoomsPage /></ProtectedRoute>} />
        <Route path="/rooms/:roomId" element={<ProtectedRoute><HallRoom /></ProtectedRoute>} />

      </Routes>
    </Router>
  );
}

export default App;
