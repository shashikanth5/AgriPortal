import { Sprout } from 'lucide-react';
import FormShell from '../components/layout/FormShell';
import LoginForm from '../components/auth/LoginForm';
import { usePageMeta } from '../utils/usePageMeta';

export default function Login() {
  usePageMeta('Login | AgriPortal', 'Sign in to the AgriPortal agriculture services prototype as a farmer, seller, or buyer.');

  return (
    <FormShell
      icon={<Sprout size={22} />}
      title="Login"
      subtitle="Choose a role and continue to your workspace."
      align="center"
    >
      <LoginForm />
    </FormShell>
  );
}
