import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAllProducts } from '../store/selectors';
import { categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { TruckIcon, ShieldCheckIcon, HeadphonesIcon } from '../components/Icons';
import './Home.css';

function Home({ onOpenCatalog }) {
  const allProducts = useSelector(selectAllProducts);

  const hitIds = [1, 7, 16, 17];
  const hitProducts = allProducts.filter((p) => hitIds.includes(p.id));

  return (
    <div className="home-page">
      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-badge">Новая коллекция 2026</span>
          <h1>Технологии, которые всегда под рукой</h1>
          <p>
            Смартфоны, игровые ноутбуки, мониторы и периферия от проверенных
            брендов с официальной гарантией и быстрой доставкой по Беларуси.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="hero-btn-primary"
              onClick={onOpenCatalog}
            >
              ☰ Выбрать категорию
            </button>
            <Link to="/catalog" className="hero-btn-secondary">
              Смотреть весь каталог →
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="/images/Iphone15pro.jpg"
            alt="Флагманская техника BranMakShop"
            className="hero-showcase-img"
          />
        </div>

        <div className="hero-trust-row">
          <div className="trust-item">
            <span className="trust-icon">
              <TruckIcon size={20} />
            </span>
            <span>Быстрая доставка за 1–2 дня</span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">
              <ShieldCheckIcon size={20} />
            </span>
            <span>Официальная гарантия 100%</span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">
              <HeadphonesIcon size={20} />
            </span>
            <span>Поддержка клиентов 7 дней в неделю</span>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-header">
          <div>
            <span className="section-kicker">- НАШИ КАТЕГОРИИ</span>
            <h2>Популярные разделы</h2>
          </div>
          <Link to="/catalog" className="section-link">
            Все категории →
          </Link>
        </div>

        <div className="home-categories-grid">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/catalog?category=${cat.id}`}
              className="home-cat-card"
            >
              <div className="home-cat-img-box">
                <img src={cat.image} alt={cat.name} />
              </div>
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-header">
          <div>
            <span className="section-kicker">- ВЫБОР ПОКУПАТЕЛЕЙ</span>
            <h2>Хиты продаж</h2>
          </div>
          <Link to="/catalog" className="section-link">
            Перейти в каталог →
          </Link>
        </div>

        <div className="products-grid">
          {hitProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="promo-banner">
        <div className="promo-text">
          <span className="hero-badge">Специальное предложение</span>
          <h2>Выгодные цены на игровую зону и ноутбуки</h2>
          <p>
            Соберите идеальное рабочее или игровое место: механические клавиатуры,
            ультралёгкие мыши и мощные ноутбуки в наличии.
          </p>
          <Link to="/catalog?category=gaming" className="hero-btn-primary">
            Перейти к подборке →
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
