import { Request, Response, NextFunction } from "express";
import { auth } from "express-oauth2-jwt-bearer";
import jwt from "jsonwebtoken";
import User from "../models/user";

declare global {
    namespace Express {
        interface Request {
            auth0Id: string;
            userId: string;
        }
    }
}

export const jwtCheck = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL,
  tokenSigningAlg: 'RS256'
});

export const jwtParse = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    // 1. Get the access token from the authorization header in the request
    const { authorization } = req.headers;
    if(!authorization || !authorization.startsWith("Bearer ")){
        return res.sendStatus(401);
    }

    // JWT format: "Bearer <token>", we need the second item
    const token = authorization.split(" ")[1];

    try {
        const decoded = jwt.decode(token) as jwt.JwtPayload;
        const auth0Id = decoded.sub;

        // 2. Find the user in the database using the auth0Id
        const user = await User.findOne({ auth0Id });
        if (!user) {
            return res.sendStatus(401);
        }

        // 3. Attach the user to the request object
        req.auth0Id = auth0Id as string;
        req.userId = user._id.toString();
        next();
    } catch (error) {
        return res.sendStatus(401);
    }
};