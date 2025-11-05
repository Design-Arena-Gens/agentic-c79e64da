'use client';

import { useState } from 'react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <>
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          background: #0a0a0a;
          color: #ffffff;
          overflow-x: hidden;
        }

        .header {
          position: fixed;
          top: 0;
          width: 100%;
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(10px);
          z-index: 1000;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .nav-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -1px;
          background: linear-gradient(135deg, #ff0000, #cc0000);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-links {
          display: flex;
          gap: 40px;
          list-style: none;
        }

        .nav-links a {
          color: #ffffff;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s;
          cursor: pointer;
        }

        .nav-links a:hover {
          color: #ff0000;
        }

        .hero {
          height: 100vh;
          background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)),
                      url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"><rect fill="%23151515"/><path d="M0 400 Q480 300 960 400 T1920 400 V1080 H0 Z" fill="%231a1a1a"/></svg>');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
        }

        .hero-content {
          max-width: 900px;
          padding: 0 20px;
          animation: fadeInUp 1s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero h1 {
          font-size: 72px;
          font-weight: 900;
          margin-bottom: 24px;
          line-height: 1.1;
          letter-spacing: -2px;
        }

        .hero h1 .highlight {
          background: linear-gradient(135deg, #ff0000, #cc0000);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero p {
          font-size: 24px;
          color: #cccccc;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .cta-button {
          display: inline-block;
          background: linear-gradient(135deg, #ff0000, #cc0000);
          color: white;
          padding: 18px 48px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          font-size: 18px;
          transition: transform 0.3s, box-shadow 0.3s;
          border: none;
          cursor: pointer;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(255, 0, 0, 0.4);
        }

        .section {
          padding: 120px 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .section-title {
          font-size: 48px;
          font-weight: 800;
          margin-bottom: 60px;
          text-align: center;
          letter-spacing: -1px;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 40px;
          margin-top: 60px;
        }

        .feature-card {
          background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%);
          padding: 40px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: transform 0.3s, border-color 0.3s;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          border-color: rgba(255, 0, 0, 0.5);
        }

        .feature-icon {
          font-size: 48px;
          margin-bottom: 24px;
        }

        .feature-card h3 {
          font-size: 24px;
          margin-bottom: 16px;
          font-weight: 700;
        }

        .feature-card p {
          color: #aaaaaa;
          line-height: 1.6;
          font-size: 16px;
        }

        .ranges-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 40px;
          margin-top: 60px;
        }

        .range-card {
          background: #1a1a1a;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: transform 0.3s;
        }

        .range-card:hover {
          transform: translateY(-5px);
        }

        .range-image {
          width: 100%;
          height: 250px;
          background: linear-gradient(135deg, #2a2a2a, #1a1a1a);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 80px;
        }

        .range-content {
          padding: 30px;
        }

        .range-content h3 {
          font-size: 24px;
          margin-bottom: 12px;
          font-weight: 700;
        }

        .range-location {
          color: #ff0000;
          margin-bottom: 16px;
          font-weight: 500;
        }

        .range-content p {
          color: #aaaaaa;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
          margin-top: 60px;
          text-align: center;
        }

        .stat-card {
          padding: 40px 20px;
        }

        .stat-number {
          font-size: 64px;
          font-weight: 900;
          background: linear-gradient(135deg, #ff0000, #cc0000);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 12px;
        }

        .stat-label {
          font-size: 18px;
          color: #aaaaaa;
          font-weight: 500;
        }

        .contact-section {
          background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%);
          border-radius: 20px;
          padding: 80px 60px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .contact-info {
          display: flex;
          justify-content: center;
          gap: 60px;
          margin-top: 40px;
          flex-wrap: wrap;
        }

        .contact-item {
          text-align: center;
        }

        .contact-item .icon {
          font-size: 40px;
          margin-bottom: 16px;
        }

        .contact-item h4 {
          font-size: 20px;
          margin-bottom: 8px;
          font-weight: 600;
        }

        .contact-item p {
          color: #aaaaaa;
          font-size: 16px;
        }

        .footer {
          background: #0a0a0a;
          padding: 40px;
          text-align: center;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          margin-top: 80px;
        }

        .footer p {
          color: #666666;
        }

        @media (max-width: 768px) {
          .hero h1 {
            font-size: 42px;
          }

          .hero p {
            font-size: 18px;
          }

          .section {
            padding: 60px 20px;
          }

          .section-title {
            font-size: 36px;
          }

          .nav-links {
            gap: 20px;
            font-size: 14px;
          }

          .nav-container {
            padding: 15px 20px;
          }

          .contact-info {
            flex-direction: column;
            gap: 40px;
          }
        }
      `}</style>

      <div className="header">
        <div className="nav-container">
          <div className="logo">СТРЕЛКОМ</div>
          <ul className="nav-links">
            <li><a onClick={() => setActiveSection('home')}>Главная</a></li>
            <li><a onClick={() => setActiveSection('services')}>Услуги</a></li>
            <li><a onClick={() => setActiveSection('ranges')}>Тиры</a></li>
            <li><a onClick={() => setActiveSection('contact')}>Контакты</a></li>
          </ul>
        </div>
      </div>

      <section className="hero">
        <div className="hero-content">
          <h1>Профессиональное управление <span className="highlight">стрелковыми тирами</span></h1>
          <p>Современные комплексы для спортивной и развлекательной стрельбы по всей России</p>
          <button className="cta-button">Связаться с нами</button>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Наши преимущества</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Высокий стандарт безопасности</h3>
            <p>Все наши тиры соответствуют международным стандартам безопасности и оснащены современными системами контроля</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Профессиональные инструкторы</h3>
            <p>Команда опытных специалистов с многолетним стажем и сертификатами международного образца</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚙️</div>
            <h3>Современное оборудование</h3>
            <p>Новейшее оружие и стрелковое оборудование от ведущих мировых производителей</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Цифровое управление</h3>
            <p>Автоматизированная система бронирования, учета и контроля качества обслуживания</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌟</div>
            <h3>Индивидуальный подход</h3>
            <p>Программы для новичков и профессионалов, корпоративные мероприятия и специальные предложения</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔧</div>
            <h3>Полный сервис</h3>
            <p>Обслуживание оружия, продажа снаряжения и аксессуаров, организация соревнований</p>
          </div>
        </div>
      </section>

      <section className="section" style={{background: '#050505'}}>
        <h2 className="section-title">Наши тиры</h2>
        <div className="ranges-grid">
          <div className="range-card">
            <div className="range-image">🏙️</div>
            <div className="range-content">
              <h3>Москва Премиум</h3>
              <div className="range-location">📍 Москва, ЦАО</div>
              <p>Премиальный тир в центре столицы с 12 стрелковыми дорожками, VIP-залами и рестораном</p>
            </div>
          </div>
          <div className="range-card">
            <div className="range-image">🌆</div>
            <div className="range-content">
              <h3>Санкт-Петербург Арена</h3>
              <div className="range-location">📍 Санкт-Петербург</div>
              <p>Современный комплекс с крытыми и открытыми дорожками, магазином и учебным центром</p>
            </div>
          </div>
          <div className="range-card">
            <div className="range-image">🏢</div>
            <div className="range-content">
              <h3>Екатеринбург Спорт</h3>
              <div className="range-location">📍 Екатеринбург</div>
              <p>Спортивно-тренировочный комплекс для подготовки профессиональных стрелков и спортсменов</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Факты и цифры</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">15+</div>
            <div className="stat-label">Тиров по России</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">50К+</div>
            <div className="stat-label">Посетителей в год</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">100+</div>
            <div className="stat-label">Профессионалов</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">10</div>
            <div className="stat-label">Лет на рынке</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="contact-section">
          <h2 className="section-title" style={{marginBottom: '20px'}}>Свяжитесь с нами</h2>
          <p style={{color: '#aaaaaa', fontSize: '18px', marginBottom: '40px'}}>
            Мы всегда рады ответить на ваши вопросы и помочь выбрать подходящий тир
          </p>
          <div className="contact-info">
            <div className="contact-item">
              <div className="icon">📞</div>
              <h4>Телефон</h4>
              <p>+7 (495) 123-45-67</p>
            </div>
            <div className="contact-item">
              <div className="icon">✉️</div>
              <h4>Email</h4>
              <p>info@strelkom.ru</p>
            </div>
            <div className="contact-item">
              <div className="icon">💬</div>
              <h4>Telegram</h4>
              <p>@strelkom_official</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2024 СТРЕЛКОМ. Все права защищены.</p>
      </footer>
    </>
  );
}
