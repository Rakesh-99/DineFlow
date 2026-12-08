import { type Response } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

type TokenPayload = {
    userId: string;
};

type GenerateToken = (userId: string, res: Response) => Promise<void>;

const generateToken: GenerateToken = async (userId: string, res: Response): Promise<void> => {
    try {
        const jwtSecret: jwt.Secret | undefined = process.env.JWT_TOKEN;
        if (!jwtSecret) {
            throw new Error('JWT_TOKEN is not configured');
        }

        const payload: TokenPayload = { userId };
        const token: string = jwt.sign(payload, jwtSecret, { expiresIn: '7d' });

        res.cookie('token', token, {
            maxAge: 60 * 60 * 1000,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
        });
    } catch (error: unknown) {
        const message: string = error instanceof Error ? error.message : String(error);
        console.log(`Could not generate token, ${message}`);
    }
};

export default generateToken;
