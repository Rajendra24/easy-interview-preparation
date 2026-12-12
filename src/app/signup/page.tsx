import type {Metadata} from 'next';
import {AuthShell} from '@/components/auth/AuthShell';
import {SignupForm} from '@/components/auth/SignupForm';

export const metadata: Metadata = {
  title: 'Sign Up | Easy Interview Preparation',
  description: 'Create your account and start your interview preparation journey today.',
};

export default function SignupPage() {
  return (
    <AuthShell mode="signup">
      <SignupForm />
    </AuthShell>
  );
}
