import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect dashboard routes
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/card') || pathname.startsWith('/send') || pathname.startsWith('/topup') || pathname.startsWith('/activity') || pathname.startsWith('/settings')) {
    const token = request.cookies.get('darnile_token')?.value
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/card/:path*', '/send/:path*', '/topup/:path*', '/activity/:path*', '/settings/:path*'],
}
