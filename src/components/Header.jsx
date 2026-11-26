// Header.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingBag,
  Heart,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';
import './Header.css';

const Header = ({
  lang,
  setLang,
  theme,
  toggleTheme,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  setSearchQuery,
  activeCategory,
  onSelectCategory,
  t,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'all', label: t.nav.catalog, href: '#catalog' },
    { id: 'rings', label: t.nav.rings, href: '#catalog' },
    { id: 'necklaces', label: t.nav.necklaces, href: '#catalog' },
    { id: 'earrings', label: t.nav.earrings, href: '#catalog' },
    { id: 'bracelets', label: t.nav.bracelets, href: '#catalog' },
  ];

  const handleNavClick = (categoryId) => {
    onSelectCategory(categoryId);
    setMobileMenuOpen(false);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <a
          href="#top"
          className="brand-logo"
          onClick={() => onSelectCategory('all')}
        >
          <span className="brand-logo-main">AURELIA</span>
          <span className="brand-logo-sub">Fine Jewelry</span>
        </a>

        <nav className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeCategory === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          <a href="#atelier" className="nav-link">
            {t.nav.atelier}
          </a>
        </nav>

        <div className="header-actions">
          <div className="lang-switcher" role="group" aria-label="Language switcher">
            {['uz', 'ru', 'en'].map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-btn ${lang === code ? 'active' : ''}`}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="icon-action-btn"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search"
          >
            <Search size={18} strokeWidth={1.6} />
          </button>

          <button
            type="button"
            className="icon-action-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon size={18} strokeWidth={1.6} />
            ) : (
              <Sun size={18} strokeWidth={1.6} />
            )}
          </button>

          <button
            type="button"
            className="icon-action-btn"
            onClick={onOpenWishlist}
            aria-label="Wishlist"
          >
            <Heart size={18} strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="badge-count">{wishlistCount}</span>
            )}
          </button>

          <button
            type="button"
            className="icon-action-btn"
            onClick={onOpenCart}
            aria-label="Shopping bag"
          >
            <ShoppingBag size={18} strokeWidth={1.6} />
            {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
          </button>

          <button
            type="button"
            className="icon-action-btn mobile-menu-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="search-bar-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="search-bar-inner">
              <Search size={18} color="var(--accent-gold)" />
              <input
                type="text"
                className="search-input-field"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{ fontSize: '12px', color: 'var(--text-muted)' }}
                >
                  {t.clear}
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mobile-nav-link"
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
            <a
              href="#atelier"
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.atelier}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;