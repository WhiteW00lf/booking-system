import {generateSessionToken} from "../utils/SessionToken.ts";
import type {UserData} from "../repositories/user.repository.ts";
import {createSession} from '../repositories/session.repository.ts'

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
