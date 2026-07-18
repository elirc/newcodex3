import type { NextFunction, Request, Response } from "express";

export type Role = "reader" | "author" | "editor" | "admin" | "member" | "organizer";

export type SessionUser = {
  id: string;
  email: string;
  roles: Role[];
};

export type AuthedRequest = Request & {
  user?: SessionUser;
};

declare global {
  namespace Express {
    interface Request {
      user?: SessionUser;
    }
  }
}

export function hasAnyRole(user: SessionUser | undefined, roles: Role[]): boolean {
  return Boolean(user && roles.some((role) => user.roles.includes(role)));
}

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  if (!req.user) {
    res.status(401).json({ error: "AUTHENTICATION_REQUIRED" });
    return;
  }

  next();
}

export function requireRoles(...roles: Role[]) {
  return (req: AuthedRequest, res: Response, next: NextFunction) => {
    if (!hasAnyRole(req.user, roles)) {
      res.status(403).json({ error: "INSUFFICIENT_ROLE", requiredRoles: roles });
      return;
    }

    next();
  };
}

export function canManageResource(user: SessionUser | undefined, ownerId: string): boolean {
  return Boolean(user && (user.id === ownerId || user.roles.includes("admin")));
}
