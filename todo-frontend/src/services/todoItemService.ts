import apiClient from "./apiClient";
import type { Response, PaginatedResult } from "../types/api/common";
import type { TodoItem, UpdateTodoItem, DetailTodoItem, TodoItemQueryParameters, CreateTodoItem } from "../types/entities/todoItem";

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

export const createTodoItem = async (data: CreateTodoItem): Promise<DetailTodoItem> =>{
  try{
    const response = await apiClient.post<Response<DetailTodoItem>>('/todoItems', data);

    if (response.data.isSuccess && response.data.data){
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to create todo item');
  }
  catch(error){
    console.log(error);
    throw error;
  }
};

export const updateTodoItem = async ({ id, data }: { id: string, data: UpdateTodoItem }): Promise<DetailTodoItem> => {
  try{
    const response = await apiClient.patch<Response<DetailTodoItem>>(`/todoItems/${id}`, data);

    if (response.data.isSuccess && response.data.data) {
        return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to update todo item');
  }
  catch(error){
    console.log(error);
    throw error;
  }
};

export const deleteTodoItem = async (id: string): Promise<void> => {
  try{
    const response = await apiClient.delete<Response<null>>(`/todoItems/${id}`);

    if (response.status === 204){
      return;
    }
    
    throw new Error('Failed to delete todo item: ' + response.status);
  }
  catch(error){
    console.log(error);
    throw error;
  }
}