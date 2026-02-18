import { type NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // 1. Initialize Supabase Client
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value));
          response = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // 2. Check User Session
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 3. PROTECTED ROUTES LOGIC
  const path = request.nextUrl.pathname;

  // A. Protect Admin Routes
  if (path.startsWith('/admin')) {
    if (!user) {
      // Not logged in? Redirect to Login
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
    
    // Check if user is actually an admin (Fetch role from DB)
    // Note: For extreme security, use Custom Claims. For this app, we check the profile.
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      // Logged in but not Admin? Redirect to Home
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // B. Protect User Profile
  if (path.startsWith('/profile') && !user) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // C. Redirect Logged-in users away from Login/Register
  if ((path === '/auth/login' || path === '/auth/register') && user) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};