import { Sprout } from 'lucide-react';
import FormShell from '../components/layout/FormShell';
import LoginForm from '../components/auth/LoginForm';
import { usePageMeta } from '../utils/usePageMeta';

export default function Login() {
  usePageMeta('Login | AgriPortal', 'Sign in to the AgriPortal agriculture services prototype.');

  return (
    <FormShell
      icon={<Sprout size={22} />}
      title="Login"
      subtitle="Sign in with your mobile number to continue."
      align="center"
    >
      <LoginForm />
    </FormShell>
  );
}
