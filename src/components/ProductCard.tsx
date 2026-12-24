import type { Product } from '../types/product';
import { useCartStore } from '../stores/cart-store';

import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const quantity = useCartStore((state) => state.items[product.id]?.quantity ?? 0);
  return (
    <article className="product-card">
      <div className="product-card__image-wrapper">
        <img
          className="product-card__image"
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
        <span className="product-card__rating">
          ★ {product.rating.rate} ({product.rating.count})
        </span>
      </div>

      <p className="product-card__category">{product.category}</p>
      <h2 className="product-card__title">{product.title}</h2>
      <p className="product-card__description">{product.description}</p>

      <div className="product-card__footer">
        <strong className="product-card__price">${product.price.toFixed(2)}</strong>
        <button type="button" onClick={() => addItem(product)}>
          Add to cart
        </button>
        {quantity > 0 && (
          <div>
            <span>In cart: {quantity}</span>
            <button type="button" onClick={() => removeItem(product.id)}>
              Remove
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
