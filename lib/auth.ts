import { SignJWT, jwtVerify } from "jose";

// const secretKey = new TextEncoder().encode(process.env.JWT_SECRET);
const secretKey = new TextEncoder().encode('abcd1234');

export async function signJwt(payload: any) {
    return new SignJWT(payload)
        .setProtectedHeader({alg: 'HS256'})
        .setIssuedAt()
        .setExpirationTime('24h')
        .sign(secretKey);
} //Header.Payload.Signature

export async function verifyJwt(token: string) {
    try {
        const {payload} = await jwtVerify(token, secretKey)
        return payload;
    } catch (error) {
        console.log(error);
        return null;
    }
} //{ ID: 'temp', iat: 1769352830, exp: 1769439230 }
