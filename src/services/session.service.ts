import {generateSessionToken} from "../utils/SessionToken.ts";
import {createSession, destroySessionByTokenHash} from '../repositories/session.repository.ts'
import {createHash} from "node:crypto";

export  async function createSessionToken(id: string) {

    const {secret,tokenHash} = generateSessionToken();


    const expiresAt = new Date(Date.now() +  24 * 60 * 60 * 1000);


    await createSession(
        {userId: id,
        token_hash:tokenHash ,
        expires_at: expiresAt
        });

    return {
        secret,
        expiresAt
    }
}


export async function logoutSession(token: string) {
    const hash = createHash('sha256').update(token) .digest('hex');
    await destroySessionByTokenHash(hash);

}