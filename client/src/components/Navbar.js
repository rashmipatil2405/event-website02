import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Import CSS file

function Navbar() {
  return (
    <nav>
      <Link className="nav-link" to="/signup">Signup</Link>
      <Link className="nav-link" to="/signin">Signin</Link>
      <Link className="nav-link" to="/">Home</Link>
      <Link className="nav-link" to="/create">Create Event</Link>
      <Link className="nav-link" to="/logout">Logout</Link>
    </nav>
  );
}

export default Navbar;