import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <img 
        src="/hero_pho_ga.png" 
        alt="Phở Gà Đà Nẵng ở bãi biển" 
        className="hero-background fade-in" 
      />
      <div className="container">
        <div className="hero-content fade-in">
          <h1>Hương Vị Phở Bắc,<br/>Gió Biển Miền Trung</h1>
          <p>Thưởng thức đặc sản Phở Gà truyền thống với nước dùng thanh ngọt, thịt đồi dai giòn sần sật giữa lòng Đà Nẵng đầy nắng gió.</p>
          <a href="#order" className="btn-primary">Đặt Bàn Ngay</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
