export interface TodoItem{
    id: string;
    title: string;
    isCompleted: boolean;
}

export interface CreateTodoItem{
    title: string;
    description: string | null;
    categoryId: string | null;
    dueDate: string | null;
    priority: number;
}

export interface UpdateTodoItem{
    title: string | null;
    description: string | null;
    isCompleted: boolean | null;
    categoryId: string | null;
    dueDate: string | null;
    priority: number | null;
}

export interface DetailTodoItem{
    id: string;
    title: string,
    description: string | null;
    isCompleted: boolean;
    categoryId: string | null;
    categoryName: string | null;
    dueDate: string | null;
    priority: number;
}