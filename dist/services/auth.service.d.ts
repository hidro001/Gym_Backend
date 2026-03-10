import type { RegisterInput, LoginInput } from '../validators';
import type { IUser, UserRole } from '../models/User';
export declare function register(input: RegisterInput): Promise<{
    user: IUser;
    token: string;
}>;
export declare function login(input: LoginInput): Promise<{
    user: IUser;
    token: string;
}>;
export declare function generateToken(user: {
    _id: unknown;
    email: string;
    role: UserRole;
}): string;
export declare function comparePassword(userId: string, plainPassword: string): Promise<boolean>;
export declare function updatePassword(userId: string, newPassword: string): Promise<void>;
//# sourceMappingURL=auth.service.d.ts.map