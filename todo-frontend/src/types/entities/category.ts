import type { TodoItem } from "./todoItem";

export interface Category{
    id: string;
    name: string;
    color: string;
}

export interface CreateCategory{
    name: string;
    color: string;
}

export interface UpdateCategory{
    name: string | null;
    color: string | null;
}

export interface DetailCategory{
    id: string;
    name: string;
    color: string;
    todoItems: TodoItem[];
}