import type { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken';

declare global {
    namespace Express {
        interface Request {
            userId: string;
        }
    }
}

const isUserAuthenticated = async ( req : Request, res : Response, next : NextFunction) => {
    try {
        const token : string = req.cookies.token ;

        if(!token) {
            return res.status(401).json({
                success : false ,
                message : `User token not found!`
            })
        };

        // then verify the token sifneture :

        const verifyToken : string | jwt.JwtPayload = await jwt.verify(token , process.env.JWT_TOKEN as string);

        if(typeof verifyToken === "string" || typeof verifyToken.userId !== "string") {
            return res.status(401).json( {
                success : false ,
                message : `Invalid token signeture!`
            })
        };

        req.userId = verifyToken.userId;
        next() ;

    } catch (error) {
        return res.status(500).json({
            success: false ,
            message :  `Internal Server Erorr, ${error}`
        })
    }
};


export default isUserAuthenticated;
