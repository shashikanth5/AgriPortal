import { Link } from 'react-router-dom';
import { Facebook, Heart, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react';
import Logo from '../common/Logo';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p className="footer-lead">
            Empowering Farmers
            <br />
            Building a Better Tomorrow
          </p>
          <div className="social-row">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <Twitter size={18} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              <Youtube size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram size={18} />
            </a>
          </div>
        </div>
        <div>
          <h2>{t('Quick Links')}</h2>
          <Link to="/">{t('Home')}</Link>
          <Link to="/about">{t('About Us')}</Link>
          <Link to="/services">{t('Services')}</Link>
          <Link to="/marketplace">{t('Marketplace')}</Link>
          <Link to="/contact">{t('Contact Us')}</Link>
        </div>
        <div>
          <h2>{t('Services')}</h2>
          <Link to="/farmer/crops">{t('Apply for Crop Cultivation')}</Link>
          <Link to="/buyer/buy-crop">{t('Crop Buyer (For Traders Only)')}</Link>
          <Link to="/seller/sell-crop">{t('Crop Seller (For Traders Only)')}</Link>
          <Link to="/storage">{t('Search Godown or Cold Storages')}</Link>
          <Link to="/storage/register">{t('Register Your Godown or Cold Storage')}</Link>
        </div>
        <div>
          <h2>{t('Support')}</h2>
          <Link to="/help">{t('Help Center')}</Link>
          <Link to="/privacy">{t('Privacy Policy')}</Link>
          <Link to="/terms">{t('Terms & Conditions')}</Link>
          <Link to="/help">{t('Farmer Assistance')}</Link>
        </div>
        <div>
          <h2>{t('Contact Us')}</h2>
          <p>
            <Mail size={16} /> support@agriportal.com
          </p>
          <p>
            <Phone size={16} /> +91 9876543210
          </p>
          <p>
            <MapPin size={16} /> Hyderabad, Telangana, India
          </p>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>© 2024 AgriPortal. All rights reserved.</span>
        <span className="made-for">
          Made with <Heart size={14} aria-hidden="true" /> for Farmers
        </span>
      </div>
    </footer>
  );
}
