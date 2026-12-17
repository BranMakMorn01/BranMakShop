import { useNavigate } from 'react-router-dom';
import { categories } from '../data/products';
import './CategoryDrawer.css';

function CategoryDrawer({ isOpen, onClose, drawerRef }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSelectCategory = (categoryId) => {
    onClose();
    if (categoryId === 'all') {
      navigate('/catalog');
    } else {
      navigate(`/catalog?category=${categoryId}`);
    }
  };

  return (
    <div className="drawer-backdrop">
      <aside className="category-drawer" ref={drawerRef}>
        <div className="drawer-header">
          <h3>Категории товаров</h3>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Закрыть меню"
          >
            ✕
          </button>
        </div>

        <ul className="drawer-list">
          <li>
            <button
              type="button"
              className="drawer-item drawer-item-all"
              onClick={() => handleSelectCategory('all')}
            >
              <span>Все товары каталога</span>
              <span className="drawer-arrow">→</span>
            </button>
          </li>

          {categories.map((cat) => (
            <li key={cat.id}>
              <button
                type="button"
                className="drawer-item"
                onClick={() => handleSelectCategory(cat.id)}
              >
                <div className="drawer-item-left">
                  <img src={cat.image} alt={cat.name} className="drawer-thumb" />
                  <span>{cat.name}</span>
                </div>
                <span className="drawer-arrow">›</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

export default CategoryDrawer;
