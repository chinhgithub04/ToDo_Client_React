import type { PaginationQuery } from "../api/common";
import type { Priority, SortBy, SortOrder } from "../enums";

export interface TodoItem {
    id: string;
    title: string;
    isCompleted: boolean;
}

export interface TodoItemList {
    id: string;
    title: string;
    descriptionPreview: string | null;
    isCompleted: boolean;
    dueDate: string | null;
    priority: Priority | null;
    categoryId: string | null;
    categoryName: string | null;
    categoryColor: string | null;
}

export interface CreateTodoItem {
    title: string;
    description: string | null;
    categoryId: string | null;
    dueDate: string | null;
    priority: Priority;
}

export interface UpdateTodoItem {
    title: string | null;
    description: string | null;
    isCompleted: boolean | null;
    categoryId: string | null;
    dueDate: string | null;
    priority: Priority | null;
}

export interface DetailTodoItem {
    id: string;
    title: string,
    description: string | null;
    isCompleted: boolean;
    categoryId: string | null;
    categoryName: string | null;
    dueDate: string | null;
    priority: Priority;
}

export interface TodoItemQueryParameters extends PaginationQuery {
    isCompleted?: boolean;
    categoryId?: string;
    searchTerm?: string;
    priority?: Priority;
    isOverDue?: boolean;
    sortBy?: SortBy;
    sortOrder?: SortOrder;
}