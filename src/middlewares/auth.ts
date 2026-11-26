import {type Request, type Response, type NextFunction} from 'express';
import AppError from "../errors/AppError.ts";
import {createHash} from "node:crypto";
import {findSessionByTokenHash} from "../repositories/session.repository.ts";

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
    const sessionToken = req.cookies?.session;
    if(sessionToken === undefined || typeof sessionToken !== 'string' || sessionToken.length < 1) {
        throw new AppError('Unauthorized', 401);
    }

    const hash = createHash('sha256').update(sessionToken).digest('hex');
    const session = await findSessionByTokenHash(hash);
    if (!session) {
        throw new AppError('Unauthorized', 401);

    }

    if(session.expires_at <= new Date()) {
        throw new AppError('Session expired', 401);
    }

    res.locals.userId = session.userId;

    next();

}