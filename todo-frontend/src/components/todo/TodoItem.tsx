import type { TodoItemList } from "../../types/entities/todoItem";

interface TodoItemProps {
  todo: TodoItemList;
  onToggleComplete: (todoId: string, currentStatus: boolean) => void;
  onDelete: (todo: TodoItemList) => void;
  onEdit: (todo: TodoItemList) => void;
  isUpdating?: boolean;
}

const TodoItem = ({
  todo,
  onToggleComplete,
  onDelete,
  onEdit,
  isUpdating = false,
}: TodoItemProps) => {
  return (
    <div
      className={`p-4 rounded-lg border transition-colors ${
        todo.isCompleted
          ? "bg-green-50 border-green-200"
          : "bg-white border-gray-200 hover:border-gray-300"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          {/* Toggle Complete Button */}
          <button
            onClick={() => onToggleComplete(todo.id, todo.isCompleted)}
            className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-200 group shrink-0 ${
              todo.isCompleted
                ? "bg-green-500 border-green-500"
                : "border-gray-300 hover:border-green-400 hover:bg-green-50"
            } ${isUpdating ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={isUpdating}
          >
            {todo.isCompleted ? (
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7"></path>
              </svg>
            ) : (
              <svg
                className="w-4 h-4 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7"></path>
              </svg>
            )}
          </button>

          {/* Todo Content */}
          <div className="flex-1 min-w-0">
            <h3
              className={`font-medium ${
                todo.isCompleted
                  ? "line-through text-gray-500"
                  : "text-gray-900"
              }`}
            >
              {todo.title}
            </h3>

            {todo.descriptionPreview && (
              <p
                className={`text-sm mt-1 ${
                  todo.isCompleted ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {todo.descriptionPreview}
              </p>
            )}

            {/* Metadata: Due Date and Category */}
            <div className="flex items-center gap-3 mt-2 text-xs">
              {todo.dueDate && (
                <span
                  className={`flex items-center gap-1 ${
                    todo.isCompleted ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  {new Date(todo.dueDate).toLocaleDateString()}
                </span>
              )}

              {todo.categoryName && (
                <span
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: todo.categoryColor
                      ? `${todo.categoryColor}20`
                      : "#f3f4f6",
                    color: todo.categoryColor || "#6b7280",
                  }}
                >
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"></path>
                  </svg>
                  {todo.categoryName}
                </span>
              )}

              {todo.priority !== undefined && todo.priority !== null && (
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    todo.priority === 4
                      ? "bg-red-100 text-red-700"
                      : todo.priority === 3
                      ? "bg-orange-100 text-orange-700"
                      : todo.priority === 2
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {todo.priority === 4
                    ? "Urgent"
                    : todo.priority === 3
                    ? "High"
                    : todo.priority === 2
                    ? "Medium"
                    : "Low"}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 ml-4 shrink-0">
          {/* Status Badge */}
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              todo.isCompleted
                ? "bg-green-100 text-green-800"
                : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {todo.isCompleted ? "Completed" : "Pending"}
          </span>

          {/* Edit Button */}
          <button
            onClick={() => onEdit(todo)}
            className="p-1.5 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors"
            title="Edit todo"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
            </svg>
          </button>

          {/* Delete Button */}
          <button
            onClick={() => onDelete(todo)}
            className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
            title="Delete todo"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
