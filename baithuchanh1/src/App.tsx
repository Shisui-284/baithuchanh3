import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; 
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import About from './pages/About';

const App: React.FC = () => {
  return (
    <Router>
      {/* Thanh menu Header */}
      <Navbar /> 
      
      {/* Khu vực thay đổi nội dung khi chuyển trang */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/about-us" element={<About />} />
      </Routes>

      {/* Footer chung cho tất cả các trang */}
      <footer className="footer">
        <p>© 2026 Hệ thống Đặt phòng Khách sạn. Bản quyền thuộc về Nhóm của bạn.</p>
      </footer>
    </Router>
  );
};

export default App;