import type { Login, LoginResponse, Register } from "../types/api/auth";
import type { Response } from "../types/api/common";
import apiClient from "./apiClient";

export const registerUser = async (data: Register): Promise<Response<LoginResponse>> =>{
    const response = await apiClient.post<Response<LoginResponse>>('/auth/register', data);
    return response.data;
};

export const loginUser = async (data: Login): Promise<Response<LoginResponse>> =>{
    const response = await apiClient.post<Response<LoginResponse>>('/auth/login', data);
    return response.data;
};