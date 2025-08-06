// app/auth/login/page.js
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import LoginClient from './LoginClient';

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session) redirect('/user/dashboard');
  return <LoginClient />;
}
