import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // On laisse passer la page de login et son API elle-même
  if (pathname === '/admin/login' || pathname === '/api/admin/login') {
    return NextResponse.next();
  }

  const isAdminPage = pathname.startsWith('/admin');
  const isProtectedApi =
    pathname.startsWith('/api/admin') ||
    (pathname === '/api/settings' && req.method === 'POST');

  if (isAdminPage || isProtectedApi) {
    const session = req.cookies.get('novus_admin_session')?.value;
    if (session !== process.env.ADMIN_SESSION_SECRET) {
      if (isAdminPage) {
        const loginUrl = new URL('/admin/login', req.url);
        return NextResponse.redirect(loginUrl);
      }
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*', '/api/settings'],
};
