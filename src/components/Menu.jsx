import React from 'react';

const menuItems = [
  { id: 1, name: 'Phở Gà Đùi', desc: 'Đùi gà ta giòn dai, nước dùng thanh ngọt', price: '60.000đ', icon: '🍜' },
  { id: 2, name: 'Phở Gà Lườn', desc: 'Thịt lườn trắng mềm, ít béo', price: '50.000đ', icon: '🍜' },
  { id: 3, name: 'Phở Gà Đặc Biệt', desc: 'Đầy đủ thịt, trứng non, lòng, mề gà', price: '75.000đ', icon: '🍲' },
  { id: 4, name: 'Phở Trộn Gà', desc: 'Phở trộn khô sốt chua ngọt đậm đà', price: '65.000đ', icon: '🥗' },
  { id: 5, name: 'Gỏi Gà Xé Phay', desc: 'Gỏi gà hành tây chua ngọt khai vị', price: '120.000đ', icon: '🍗' },
  { id: 6, name: 'Trứng Non Cháy Tỏi', desc: 'Món ăn kèm thơm nức mũi', price: '80.000đ', icon: '🥚' },
  { id: 7, name: 'Trà Đá Tắc', desc: 'Giải khát mát lạnh cho ngày hè', price: '15.000đ', icon: '🍹' },
  { id: 8, name: 'Sữa Đậu Nành', desc: 'Nhà làm, nguyên chất 100%', price: '20.000đ', icon: '🥛' }
];

const Menu = () => {
  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <h2 className="section-title fade-in">Thực Đơn Nổi Bật</h2>
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <div 
              key={item.id} 
              className="menu-item fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="menu-item-icon">{item.icon}</div>
              <h3 className="menu-item-name">{item.name}</h3>
              <p className="menu-item-desc">{item.desc}</p>
              <div className="menu-item-price">{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
