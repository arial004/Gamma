import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyJwt } from "@/lib/auth";

export async function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value;

    if(request.nextUrl.pathname.startsWith('dashboard')) {
        if(!token || !(await verifyJwt(token))) {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }
    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*'],
};