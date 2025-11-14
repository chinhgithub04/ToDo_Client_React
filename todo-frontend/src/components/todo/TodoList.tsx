import type { TodoItemList } from "../../types/entities/todoItem";
import TodoItem from "./TodoItem";

interface TodoListProps {
  todos: TodoItemList[];
  onToggleComplete: (todoId: string, currentStatus: boolean) => void;
  onDelete: (todo: TodoItemList) => void;
  onEdit: (todo: TodoItemList) => void;
  isUpdating?: boolean;
  updatingTodoId?: string;
}

const TodoList = ({
  todos,
  onToggleComplete,
  onDelete,
  onEdit,
  isUpdating = false,
  updatingTodoId,
}: TodoListProps) => {
  if (todos.length === 0) {
    return (
      <div className="text-gray-500 italic text-center py-8">
        No todo items found.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onEdit={onEdit}
          isUpdating={isUpdating && updatingTodoId === todo.id}
        />
      ))}
    </div>
  );
};

export default TodoList;
