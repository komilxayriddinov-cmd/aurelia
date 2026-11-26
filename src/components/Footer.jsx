// Footer.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Camera, Send } from 'lucide-react';
import './Footer.css';

const Footer = ({ lang, t, onSelectCategory }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleCategoryJump = (catId) => {
    onSelectCategory(catId);
    const catalog = document.getElementById('catalog');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer" id="atelier">
      <div className="container">
        <motion.div
          className="footer-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <a href="#top" className="brand-logo">
              <span className="brand-logo-main">AURELIA</span>
              <span className="brand-logo-sub">Fine Jewelry</span>
            </a>
            <p className="footer-brand-desc">{t.footer.brandDesc}</p>
            <div className="footer-socials">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Instagram"
              >
                <Camera size={17} strokeWidth={1.6} />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Telegram"
              >
                <Send size={17} strokeWidth={1.6} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>{t.footer.collectionsTitle}</h4>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => handleCategoryJump('rings')}
                >
                  {t.nav.rings}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => handleCategoryJump('necklaces')}
                >
                  {t.nav.necklaces}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => handleCategoryJump('earrings')}
                >
                  {t.nav.earrings}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => handleCategoryJump('bracelets')}
                >
                  {t.nav.bracelets}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => handleCategoryJump('watches')}
                >
                  {t.nav.watches}
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.boutiqueTitle}</h4>
            <div className="footer-contact-item">
              <MapPin size={16} />
              <span>{t.footer.address}</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={16} />
              <span>+998 71 200 45 80</span>
            </div>
            <div className="footer-contact-item">
              <Mail size={16} />
              <span>concierge@aureliajewelry.uz</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>{t.footer.newsletterTitle}</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              {t.footer.newsletterDesc}
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                className="newsletter-input"
                placeholder={t.footer.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="newsletter-submit">
                {t.footer.subscribeBtn}
              </button>
            </form>
            {subscribed && (
              <p className="newsletter-status">{t.footer.subscribedMsg}</p>
            )}
          </div>
        </motion.div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AURELIA FINE JEWELRY. {t.footer.rights}</span>
          <span>585 · 750 · 925 — GIA &amp; Hallmarked</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;