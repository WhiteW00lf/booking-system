import {type Request, type Response } from 'express';
import registerUser from '../services/user.service';
import {LoginUser} from "../services/user.service";
import AppError from "../errors/AppError.ts";
import {createSessionToken, logoutSession} from "../services/session.service.ts";


export async function Login(req: Request, res: Response) {

    const userData = req.body;
        const user = await registerUser(userData);
        res.status(201).json({name: user.name, 
            email: user.email, createdAt: user.createdAt});


}

export async function EnterUser(req: Request, res: Response) {
    const email = req.body?.email;
    const password = req.body?.password;

    if (!email || !password) {
        throw new AppError('Email and password is required',400);
    }

    const user = await LoginUser(email, password);
    const session = await createSessionToken(user.id);
    res.cookie("session", session.secret, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        expires: session.expiresAt,
        path: "/"
    });
    res.status(200).json({name: user.name,status: 'Login successful'});
}

export async function LogoutUser(req: Request, res: Response) {
    const sessionToken = req.cookies?.session;
    if (typeof sessionToken === "string" && sessionToken.length > 0) {
        await logoutSession(sessionToken);
    }


    res.clearCookie("session", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/"

    });
    res.status(200).json({status: 'Logout successful'});
}
