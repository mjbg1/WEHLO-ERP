import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import WeatherInventorySystem from './components/WeatherInventorySystem';
import Settings from './components/Settings';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<WeatherInventorySystem />} />
                <Route path="/settings" element={<Settings />} />
            </Routes>
        </Router>
    );
}

export default App;
