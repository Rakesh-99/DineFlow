import type { Request, Response, NextFunction } from "express";

const globalErrorHandler = (err: Error & {statusCode: number}, req: Request, res: Response, next: NextFunction) : void => {
    const errorMsg = err.message || 'Internal Server Error';
    const statusCode  = err.statusCode || 500;

    res.status(statusCode).json({
        success : false,
        message : errorMsg,
    })
};

export default globalErrorHandler;
