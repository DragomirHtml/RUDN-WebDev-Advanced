import type { NextFunction, Request, Response } from "express"

export function checkCard(
    req: Request,
    res: Response,
    next: NextFunction
) {
if (!req.body.title || !req.body.title.trim()){
    res.status(400).json({ error: "Title is required" });
    return;
}
next();
}