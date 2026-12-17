import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { CartIcon, CheckIcon } from './Icons';
import './ProductCard.css';

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  const shortSpecs = product.specs
    ? Object.entries(product.specs).slice(0, 2)
    : [];

  return (
    <article className="product-card">
      <div className="product-card-top">
        <span className="product-code">Арт. {product.id + 353000}</span>
      </div>

      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" />
      </div>

      <div className="product-body">
        <h3 className="product-title" title={product.name}>
          {product.name}
        </h3>

        {shortSpecs.length > 0 && (
          <ul className="product-specs">
            {shortSpecs.map(([key, value]) => (
              <li key={key}>
                <span>{key}:</span> {value}
              </li>
            ))}
          </ul>
        )}

        <div className="product-footer">
          <div className="product-price">{product.price} BYN</div>
          <button
            type="button"
            className={`product-buy-btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {added ? (
              <>
                <CheckIcon size={17} />
                <span>Добавлено</span>
              </>
            ) : (
              <>
                <CartIcon size={17} />
                <span>В корзину</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
