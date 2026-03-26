import React, { useState } from 'react';

const OrderForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Cảm ơn ${formData.name}! Bạn đã đặt bàn thành công cho ${formData.guests} người vào lúc ${formData.time} ngày ${formData.date}. Phở Gà Đà Nẵng sẽ liên hệ lại ngay!`);
    setFormData({ name: '', phone: '', date: '', time: '', guests: '2' });
  };

  return (
    <section id="order" className="section order-section">
      <div className="container">
        <h2 className="section-title fade-in">Đặt Bàn / Đặt Món</h2>
        <div className="order-form-container fade-in">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Họ và tên</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                className="form-control" 
                placeholder="Nhập tên của bạn" 
                required 
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">Số điện thoại</label>
              <input 
                type="tel" 
                id="phone" 
                name="phone" 
                className="form-control" 
                placeholder="09xx xxx xxx" 
                required 
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '20px' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="date">Ngày</label>
                <input 
                  type="date" 
                  id="date" 
                  name="date" 
                  className="form-control" 
                  required 
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
              
              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="time">Giờ</label>
                <input 
                  type="time" 
                  id="time" 
                  name="time" 
                  className="form-control" 
                  required 
                  value={formData.time}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="guests">Số người</label>
              <select 
                id="guests" 
                name="guests" 
                className="form-control"
                value={formData.guests}
                onChange={handleChange}
              >
                <option value="1">1 người</option>
                <option value="2">2 người</option>
                <option value="3-4">3 - 4 người</option>
                <option value="5-8">5 - 8 người</option>
                <option value="9+">Trên 8 người</option>
              </select>
            </div>
            
            <button type="submit" className="btn-primary form-submit">Gửi Yêu Cầu</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
