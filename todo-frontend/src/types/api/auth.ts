export interface Register{
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface Login{
    email: string;
    password: string;
}

export interface LoginResponse{
    accessToken: string;
    expiresAt: string;
    userId: string;
    email: string;
    roles: string[];
}