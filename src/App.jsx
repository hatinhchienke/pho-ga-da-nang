import React, { useEffect } from 'react';
import './index.css';
import './App.css';

// Import Components
import Hero from './components/Hero';
import Menu from './components/Menu';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Simple intersection observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
        }
      });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll('.fade-in');
    animatedElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-container">
      {/* Header / Navigation */}
      <header className="header fade-in">
        <div className="container">
          <div className="logo">Phở Gà Đà Nẵng</div>
          <nav className="nav-links">
            <a href="#menu">Thực Đơn</a>
            <a href="#order">Đặt Bàn</a>
            <a href="#about">Về Chúng Tôi</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <Hero />
        <Menu />
        <OrderForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
