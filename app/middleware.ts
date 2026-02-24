import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('user_session');
  const { pathname } = request.nextUrl;

  // 1. ถ้าไม่มี Session และพยายามเข้าหน้าที่ต้องล็อกอิน
  if (!session) {
    if (pathname.startsWith('/student') || pathname.startsWith('/teacher') || pathname.startsWith('/admin')) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    return NextResponse.next();
  }

  // 2. ถ้ามี Session แล้ว
  try {
    const user = JSON.parse(session.value);

    // ถ้าล็อกอินแล้วแต่จะเข้าหน้า Login อีก ให้ดีดไปหน้าตาม Role
    if (pathname === '/login') {
      let dest = '/student';
      if (user.role === 'ADMIN') dest = '/admin/manage-users';
      else if (user.role === 'TEACHER') dest = '/teacher';
      return NextResponse.redirect(new URL(dest, request.url));
    }

    // --- ส่วนป้องกันข้าม Role ---
    
    // ถ้าพยายามเข้าหน้า Admin แต่ไม่ใช่ ADMIN
    if (pathname.startsWith('/admin') && user.role !== 'ADMIN') {
      return NextResponse.redirect(new URL(user.role === 'TEACHER' ? '/teacher' : '/student', request.url));
    }

    // ถ้าพยายามเข้าหน้า Student แต่ไม่ใช่ STUDENT
    if (pathname.startsWith('/student') && user.role !== 'STUDENT') {
      let dest = user.role === 'ADMIN' ? '/admin/manage-users' : '/teacher';
      return NextResponse.redirect(new URL(dest, request.url));
    }

    // ถ้าพยายามเข้าหน้า Teacher แต่ไม่ใช่ TEACHER
    if (pathname.startsWith('/teacher') && user.role !== 'TEACHER') {
      let dest = user.role === 'ADMIN' ? '/admin/manage-users' : '/student';
      return NextResponse.redirect(new URL(dest, request.url));
    }

  } catch (error) {
    const res = NextResponse.redirect(new URL('/login', request.url));
    res.cookies.delete('user_session');
    return res;
  }

  return NextResponse.next();
}

// กำหนดให้ Middleware เฝ้าดูทุกหน้าที่เกี่ยวข้อง
export const config = {
  matcher: ['/student/:path*', '/teacher/:path*', '/admin/:path*', '/login'],
};