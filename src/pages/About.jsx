import { Link } from 'react-router-dom';
import {
  ShieldCheckIcon,
  TruckIcon,
  CreditCardIcon,
  HeadphonesIcon,
} from '../components/Icons';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <span className="about-badge"> О магазине</span>
        <h1>О компании BranMakShop</h1>
        <p className="about-lead">
          BranMakShop - современный онлайн-магазин электроники и цифровой техники.
          Мы помогаем выбирать надёжные устройства для работы, учёбы и гейминга с
          официальной гарантией и быстрой доставкой по всей Беларуси.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <div className="about-card-icon">
            <ShieldCheckIcon size={23} />
          </div>
          <h3>Оригинальная техника</h3>
          <p>
            Работаем только с официальными дистрибьюторами. На каждое устройство
            предоставляется официальная гарантия производителя.
          </p>
        </div>

        <div className="about-card">
          <div className="about-card-icon">
            <TruckIcon size={23} />
          </div>
          <h3>Быстрая доставка</h3>
          <p>
            Отправляем заказы в день подтверждения. Курьерская доставка по Минску и
            всей Беларуси занимает от 1 до 2 дней.
          </p>
        </div>

        <div className="about-card">
          <div className="about-card-icon">
            <CreditCardIcon size={23} />
          </div>
          <h3>Удобная оплата</h3>
          <p>
            Оплата банковской картой онлайн, наличными или картой курьеру при
            получении и проверке товара.
          </p>
        </div>

        <div className="about-card">
          <div className="about-card-icon">
            <HeadphonesIcon size={23} />
          </div>
          <h3>Поддержка 7 дней в неделю</h3>
          <p>
            Наши специалисты помогут подобрать конфигурацию под ваши задачи и
            бюджет без навязывания лишних услуг.
          </p>
        </div>
      </div>

      <div className="about-bottom-banner">
        <div>
          <h2>Готовы подобрать технику?</h2>
          <p>Откройте каталог - в наличии смартфоны, ноутбуки, мониторы и игровая периферия.</p>
        </div>
        <Link to="/catalog" className="about-cta-btn">
          Перейти в каталог →
        </Link>
      </div>
    </div>
  );
}

export default About;
