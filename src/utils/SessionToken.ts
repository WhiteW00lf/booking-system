import { randomBytes,createHash } from "node:crypto";


 export function generateSessionToken(){

     const secret = randomBytes(32).toString("hex");

     const tokenHash = createHash("sha256").update(secret).digest("hex");

     return {tokenHash: tokenHash, secret: secret};


}