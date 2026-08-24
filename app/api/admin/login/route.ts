import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    const validUser = process.env.ADMIN_USERNAME;
    const validPass = process.env.ADMIN_PASSWORD;
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!validUser || !validPass || !secret) {
      return NextResponse.json(
        { error: "Configuration serveur manquante (ADMIN_USERNAME / ADMIN_PASSWORD / ADMIN_SESSION_SECRET)" },
        { status: 500 }
      );
    }

    if (username !== validUser || password !== validPass) {
      return NextResponse.json({ error: 'Identifiants incorrects' }, { status: 401 });
    }

    const res = NextResponse.json({ ok: true });
    res.cookies.set('novus_admin_session', secret, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 8, // 8 heures
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Requête invalide' }, { status: 400 });
  }
}
