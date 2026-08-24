'use client';
import { useRouter } from 'next/navigation';

export default function AdminLogoutButton() {
  const router = useRouter();
  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };
  return (
    <a onClick={logout} style={{ cursor: 'pointer', marginTop: 20, color: '#f87171' }}>
      Déconnexion
    </a>
  );
}
