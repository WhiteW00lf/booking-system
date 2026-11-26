import {sessions} from '../db/schema.ts';
import db from '../index.ts'
import { eq  } from 'drizzle-orm/sqlite-core/expressions';

export type Session = typeof sessions.$inferInsert;

export async function createSession(sessionData: Session) {
    const insertedSession = await db.insert(sessions).values(sessionData).returning();
    return insertedSession[0];
}


export async function findSessionByTokenHash(tokenHash: string) {
    const result = await db.select()
        .from(sessions)
        .where(eq(sessions.token_hash, tokenHash))
        .limit(1);
    return result[0];
}


export async function destroySessionByTokenHash(tokenHash: string) {
    const deletedSession = await db.delete(sessions)
        .where(eq(sessions.token_hash, tokenHash))
        .returning();
    return deletedSession[0];
}