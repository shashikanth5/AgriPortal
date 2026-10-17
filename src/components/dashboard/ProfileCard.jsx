import { LogOut, Pencil, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export default function ProfileCard() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  if (!user) return null;
  return (
    <section className="profile-card">
      <span className="avatar" aria-hidden="true">
        <UserRound size={28} />
      </span>
      <div>
        <h2>
          {user.firstName} {user.lastName}
        </h2>
        <p>({user.role === 'buyer' ? 'Buyer' : user.role === 'seller' ? 'Seller' : 'User Name'})</p>
      </div>
      <div className="profile-actions">
        <Link to="/profile" className="btn btn-outline">
          <Pencil size={16} /> {t('Edit Profile')}
        </Link>
        <button type="button" className="btn btn-outline" onClick={logout}>
          <LogOut size={16} /> {t('Logout')}
        </button>
      </div>
    </section>
  );
}
