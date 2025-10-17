import { NextRequest, NextResponse } from "next/server";


const publicRoutes = [
    '/',
    '/auth/sign-in',
    '/auth/sign-up'
];

const privateRoutes = [
    '/users'
];

const adminRoutes = [
    '/admin',
    '/admin/users'
];


export async function middleware(request: NextRequest) {

    const isPublicRoutes = publicRoutes.some(r => request.nextUrl.pathname.startsWith(r));
    const isPrivateRoutes = privateRoutes.some(r => request.nextUrl.pathname.startsWith(r));
    const isAdminRoutes = adminRoutes.some(r => request.nextUrl.pathname.startsWith(r));

    console.log(isPrivateRoutes ? 'is private ' : 'is not private');
    console.log(isPublicRoutes ? 'is public ' : 'is not public');
    console.log(isAdminRoutes ? 'is admin ' : 'is not admin');

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}