import { NextResponse } from "next/server";
import { signJwt } from "@/lib/auth";

export async function POST(request: Request) {
    const body = await request.json();

    if(body.email === 'test@example.com' && body.password === '1234') {
        const user = { id: 1, name: 'Test', email: body.email, role: 'Admin'};
        const token = await signJwt(user);

        const response = NextResponse.json({success: true, user});
        response.cookies.set('token', token, {httpOnly: true, path: '/'})

        return response;
    }

    return NextResponse.json({error: 'login failed'}, {status: 401});
}


