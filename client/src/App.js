import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SignupPage from './pages/SignupPage';
import SigninPage from './pages/SigninPage';
import HomePage from './pages/HomePage';
import CreateEventPage from './pages/CreateEventPage';
import Navbar from './components/Navbar';
import LogoutPage from './pages/LogoutPage';

function App() {
    console.log("App component loaded - verifying client build");
    return (
        <Router>
                <Navbar />
                <Routes>
                    <Route path="/signup" element={<SignupPage />} />
                    <Route path="/signin" element={<SigninPage />} />
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreateEventPage />} />
                    <Route path="/logout" element={<LogoutPage />} />
                </Routes>
        </Router>
    );
}
export default App;