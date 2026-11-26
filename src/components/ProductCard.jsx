// ProductCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({
  product,
  index,
  lang,
  t,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  formatPrice,
}) => {
  const title = product.name[lang] || product.name.uz;
  const stoneLabel = product.stone[lang] || product.stone.uz;
  const categoryLabel = t.categories[product.category] || product.category;

  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: (index % 4) * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="product-media">
        <div className="product-top-badges">
          <span className="purity-tag">{product.purity}</span>
          {product.isNew && <span className="featured-tag">{t.newBadge}</span>}
        </div>

        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => onToggleWishlist(product.id)}
          aria-label={t.wishlistLabel}
        >
          <Heart
            size={16}
            strokeWidth={1.7}
            fill={isWishlisted ? 'var(--accent-gold)' : 'none'}
          />
        </button>

        <img
          src={product.image}
          alt={title}
          className="product-image"
          loading="lazy"
          onClick={() => onQuickView(product)}
          style={{ cursor: 'pointer' }}
        />

        <div className="product-hover-actions">
          <button
            type="button"
            className="quick-add-btn"
            onClick={() => onAddToCart(product, product.sizes?.[0] || t.standardSize)}
          >
            <ShoppingBag size={14} strokeWidth={1.8} />
            <span>{t.addToBag}</span>
          </button>

          <button
            type="button"
            className="quick-view-btn"
            onClick={() => onQuickView(product)}
            aria-label={t.quickView}
          >
            <Eye size={16} strokeWidth={1.7} />
          </button>
        </div>
      </div>

      <div className="product-body">
        <div>
          <span className="product-category-label">{categoryLabel}</span>
          <h3 className="product-title" onClick={() => onQuickView(product)}>
            {title}
          </h3>
          <p className="product-meta-line">{stoneLabel}</p>
        </div>

        <div className="product-price-row">
          <span className="product-price">{formatPrice(product.priceUzs)}</span>
          <span className="product-weight">{product.weight} g</span>
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;