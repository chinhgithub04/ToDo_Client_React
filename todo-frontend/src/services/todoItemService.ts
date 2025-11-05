import apiClient from "./apiClient";
import type { Response, PaginatedResult } from "../types/api/common";
import type { TodoItem, TodoItemQueryParameters } from "../types/entities/todoItem";

export const getTodoItems = async (params: TodoItemQueryParameters): Promise<PaginatedResult<TodoItem>> => {
    try{
        const response = await apiClient.get<Response<PaginatedResult<TodoItem>>>('/todoItems', {
            params: params,
        });

        if (response.data.isSuccess && response.data.data){
            return response.data.data;
        }

        throw new Error(response.data.message || 'Failed to fetch todo items');
    }
    catch(error){
        console.log(error);
        throw error;
    }
};