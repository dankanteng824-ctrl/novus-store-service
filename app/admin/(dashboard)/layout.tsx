import Link from 'next/link';
import AdminLogoutButton from './logout-button';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="adminGrid">
      <aside className="sidebar">
        <b>NOVUS ADMIN</b>
        <Link href="/admin">Tableau de bord</Link>
        <Link href="/admin/products">Produits</Link>
        <Link href="/admin/orders">Commandes</Link>
        <Link href="/admin/settings">Tarifs & paramètres</Link>
        <AdminLogoutButton />
      </aside>
      <section className="section">{children}</section>
    </div>
  );
}
