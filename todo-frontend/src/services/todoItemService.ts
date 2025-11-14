import apiClient from "./apiClient";
import type { Response, PaginatedResult } from "../types/api/common";
import type { UpdateTodoItem, DetailTodoItem, TodoItemQueryParameters, CreateTodoItem, TodoItemList } from "../types/entities/todoItem";

export const getTodoItems = async (params: TodoItemQueryParameters): Promise<PaginatedResult<TodoItemList>> => {
  try {
    const response = await apiClient.get<Response<PaginatedResult<TodoItemList>>>('/todoItems', {
      params: params,
    });

    if (response.data.isSuccess && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch todo items');
  }
  catch (error) {
    console.log(error);
    throw error;
  }
};

export const getTodoItemById = async (id: string): Promise<DetailTodoItem> => {
  try {
    const response = await apiClient.get<Response<DetailTodoItem>>(`/todoItems/${id}`);

    if (response.data.isSuccess && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch todo item details')
  }
  catch (error) {
    console.log(error);
    throw error;
  }
}

export const createTodoItem = async (data: CreateTodoItem): Promise<DetailTodoItem> => {
  try {
    const response = await apiClient.post<Response<DetailTodoItem>>('/todoItems', data);

    if (response.data.isSuccess && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to create todo item');
  }
  catch (error) {
    console.log(error);
    throw error;
  }
};

export const updateTodoItem = async ({ id, data }: { id: string, data: Partial<UpdateTodoItem> }): Promise<DetailTodoItem> => {
  try {
    const response = await apiClient.patch<Response<DetailTodoItem>>(`/todoItems/${id}`, data);

    if (response.data.isSuccess && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to update todo item');
  }
  catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteTodoItem = async (id: string): Promise<void> => {
  try {
    const response = await apiClient.delete<Response<null>>(`/todoItems/${id}`);

    if (response.status === 204) {
      return;
    }

    throw new Error('Failed to delete todo item: ' + response.status);
  }
  catch (error) {
    console.log(error);
    throw error;
  }
}