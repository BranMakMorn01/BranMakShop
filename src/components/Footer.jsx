import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">BranMakShop</div>
          <p>Современный интернет-магазин электроники и цифровой техники.</p>
        </div>

        <div className="footer-col">
          <h4>Навигация</h4>
          <Link to="/">Главная</Link>
          <Link to="/catalog">Каталог</Link>
          <Link to="/about">О компании</Link>
          <Link to="/contacts">Контакты</Link>
        </div>

        <div className="footer-col">
          <h4>Контакты</h4>
          <span>г. Минск, ул. Бобруйская, 27</span>
          <span>+375 (29) 335-47-83</span>
          <span>info@branmakshop.by</span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 BranMakShop. Все права защищены.</p>
      </div>
    </footer>
  );
}

export default Footer;
