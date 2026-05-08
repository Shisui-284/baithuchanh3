import React from 'react';

const Home: React.FC = () => {
  return (
    <main className="main-content">
      <div className="welcome-section">
        <h2>Tận hưởng kỳ nghỉ hoàn hảo</h2>
        <p>Trải nghiệm không gian sang trọng và dịch vụ đẳng cấp ngay trung tâm thành phố.</p>
      </div>

      {/* Form tìm phòng từ bài thực hành 1 */}
      <div>
        <div style={{ marginBottom: '10px' }}>
          <label>Nhận phòng: <input type="date" /></label>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Trả phòng: <input type="date" /></label>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Khách: 
            <select>
              <option>1 Người lớn</option>
              <option>2 Người lớn</option>
              <option>Gia đình</option>
            </select>
          </label>
        </div>
        <button className="btn-primary">Tìm Phòng Trống</button>
      </div>
    </main>
  );
};

export default Home;