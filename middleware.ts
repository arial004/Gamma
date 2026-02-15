import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyJwt } from "@/lib/auth";

export async function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value;
    const currentPath = request.nextUrl.pathname;

    if(currentPath.startsWith('dashboard')) {
        if(!token || !(await verifyJwt(token))) {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }

    if(currentPath.startsWith('login')) {
        if(token) {
            return NextResponse.redirect(new URL('/dashboard', request.url));
        }
    }

    return NextResponse.next({
        
    });
}

export const config = {
    matcher: ['/dashboard/:path*'],
};