import { Pencil, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export default function ProfileCard() {
  const { user } = useAuth();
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
      <Link to="/profile" className="btn btn-outline">
        <Pencil size={16} /> {t('Edit Profile')}
      </Link>
    </section>
  );
}
