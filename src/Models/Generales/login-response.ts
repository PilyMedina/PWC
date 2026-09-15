export interface LoginResponse {
    success: boolean;
    message: string;
    token: string;
    userName: string;
    roles: string[];
}
