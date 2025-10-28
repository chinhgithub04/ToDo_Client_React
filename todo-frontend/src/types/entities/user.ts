export interface User{
    id: string;
    email: string;
    firstName: string;
    phoneNumber: string | null;
    avatarUrl: string | null;
    roles: string[];
}