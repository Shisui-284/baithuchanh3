import React, { useEffect, useState } from 'react';
import axios from 'axios';


interface Room {
  id: number;
  name: string;
  type: string;
  price: number;
  isAvailable: boolean;
}

const Rooms: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>([]);

  
  useEffect(() => {
    axios.get('http://localhost:5089/api/rooms') 
      .then(response => {
        setRooms(response.data);
      })
      .catch(error => {
        console.error("Lỗi khi lấy dữ liệu phòng:", error);
      });
  }, []);

  return (
    <main className="main-content">
      <div className="welcome-section">
        <h2>Các Hạng Phòng Của Chúng Tôi</h2>
        <p>Danh sách các phòng hiện có tại khách sạn:</p>
        
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {rooms.map(room => (
            <li key={room.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '15px' }}>
              <h3>{room.name} ({room.type})</h3>
              <p>Giá: {room.price} VNĐ</p>
              <p>Trạng thái: {room.isAvailable ? "Còn trống" : "Đã đặt"}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default Rooms;