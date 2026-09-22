export interface LoginResponse {
    success: boolean;
    message: string;
    nombre : string;
    apellido: string;
    token: string;
    userName: string;
    roles: string[];
}
