import {sessions} from '../db/schema.ts';
import db from '../index.ts'

export type Session = typeof sessions.$inferInsert;

export async function createSession(sessionData: Session) {
    const insertedSession = await db.insert(sessions).values(sessionData).returning();
    return insertedSession[0];
}

