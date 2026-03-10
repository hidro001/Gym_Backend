import { Request, Response, NextFunction } from 'express';
import { type IUser, type UserRole } from '../models';
export interface JwtPayload {
    userId: string;
    email: string;
    role: UserRole;
}
export interface AuthRequest extends Request {
    user?: IUser;
}
export declare function authenticate(req: AuthRequest, _res: Response, next: NextFunction): Promise<void>;
export declare function authorize(...roles: UserRole[]): (req: AuthRequest, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.d.ts.map