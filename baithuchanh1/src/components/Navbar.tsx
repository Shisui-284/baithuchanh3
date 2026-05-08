import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <header className="header">
      <h1>PTIT Luxury Hotel</h1>
      <nav>
        <ul>
          <li><Link to="/">Trang chủ</Link></li>
          <li><Link to="/rooms">Hạng phòng</Link></li>
          <li><Link to="/about-us">Giới thiệu</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;