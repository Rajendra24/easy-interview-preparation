import type {Metadata} from 'next';
import {AuthShell} from '@/components/auth/AuthShell';
import {LoginForm} from '@/components/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Login | Easy Interview Preparation',
  description: 'Login to continue your interview preparation journey.',
};

export default function LoginPage() {
  return (
    <AuthShell mode="login">
      <LoginForm />
    </AuthShell>
  );
}
