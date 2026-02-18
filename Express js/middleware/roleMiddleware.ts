import { NextFunction, Request, Response } from "express";

export const roleMiddleware = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = req.user;

    if (!user) {
      res.status(401).json({ message: "Unauthorized: No user found" });
      return;
    }

    // Admin always passes
    if (user.role === "ADMIN") {
      return next();
    }

    // If user is allowed, check ownership
    if (allowedRoles.includes(user.role)) {

      // If the request has an :id parameter, enforce ownership
      if (req.params.id) {
        if (user.id !== Number(req.params.id)) {
          res.status(403).json({
            message: "Forbidden: You can only access your own data",
          });
          return;
        }
      }

      return next();
    }

    res.status(403).json({
      message: "Forbidden: Insufficient permissions",
      requiredRoles: allowedRoles,
      userRole: user.role,
    });
    return;
  };
};
