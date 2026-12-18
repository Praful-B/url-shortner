import express, {type NextFunction,type Request,type Response} from "express";
import jwt from "jsonwebtoken";
import 'dotenv/config';

function authenticateToken(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({error: "no authentication header"});
    }
    const token = authHeader.split(" ")[1];
    try {
        const secret = process.env.JWT_SECRET;
        if(!secret) {
            res.status(500).json({error: "server failed to load .env"});
        }
        const decoded = jwt.verify(token, process.env.SECRET);
        req.user = decoded;
        next();
    } catch(err) {
        return res.status(401).json({error: err});
    }
}