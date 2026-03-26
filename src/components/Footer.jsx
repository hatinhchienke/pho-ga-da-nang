import React from 'react';

const Footer = () => {
  return (
    <footer className="footer section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>Phở Gà Đà Nẵng</h3>
            <p>Hương vị Phở Bắc, Gió Biển Miền Trung.</p>
            <p>Mở cửa: 06:00 - 22:00 hằng ngày</p>
          </div>
          
          <div className="footer-col">
            <h3>Liên Hệ</h3>
            <p>📍 Địa chỉ: 123 Đường Điện Biên Phủ, Đà Nẵng</p>
            <p>📞 Điện thoại: 0905 123 456</p>
            <p>📧 Email: lienhe@phogadanang.vn</p>
          </div>
          
          <div className="footer-col">
            <h3>Theo Dõi Chúng Tôi</h3>
            <p>🌐 Facebook: /phogadanang</p>
            <p>📸 Instagram: @pho.ga.danang</p>
            <p>📱 Zalo: 0905 123 456</p>
          </div>
        </div>
        
        <div className="footer-bottom fade-in">
          <p>&copy; {new Date().getFullYear()} Phở Gà Đà Nẵng. <span className="designer-credit">Thiết kế bởi Trai Phạm</span>.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
