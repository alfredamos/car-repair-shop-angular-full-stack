import {Request, Response, NextFunction} from "express";
import {Role} from "../generated/prisma/enums";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";
import {authModel} from '../models/auth.model';

export function sameUserEmailOrAdminMiddleware(req: Request, _res: Response, next: NextFunction) {
    //----> Get the user-id and role from token detail on a request object.
    const { email: userEmail, role } = authModel.getSession(req);

    //----> Get the user-id from the request params.
    const { email } = req.params;

    //----> Check if the user is the same as the requested user or an admin.
    const isSameUser = userEmail === email;
    const isAdmin = role === Role.Admin;

    //----> Different user or not admin.
    if(!isSameUser && !isAdmin) throw catchError(StatusCodes.FORBIDDEN, "You are not authorized to perform this action.");

    //----> Move on to the next middleware.
    next();
}
