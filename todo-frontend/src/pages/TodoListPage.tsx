import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useState } from "react";
import { getCategories } from "../services/categoryService";
import { getTodoItems, updateTodoItem } from "../services/todoItemService";
import type { Category } from "../types/entities/category";
import type {
  TodoItem,
  TodoItemQueryParameters,
} from "../types/entities/todoItem";
import toast from "react-hot-toast";
import CreateTodoModal from "../components/CreateTodoModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

const TodoListPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategoryId, setSelectedCategoryId] = useState<
    string | undefined
  >(undefined);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState<TodoItem | null>(null);

  const queryClient = useQueryClient();

  const updateTodoMutation = useMutation({
    mutationFn: updateTodoItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todoItems"] });
      toast.success("1 task completed!");
    },

    onError: (error: Error) => {
      toast.error(`Update failed: ${error.message}`);
    },
  });

  const handleToggleComplete = (todoId: string, currentStatus: boolean) => {
    updateTodoMutation.mutate({
      id: todoId,
      data: {
        isCompleted: !currentStatus,
        title: null,
        description: null,
        categoryId: null,
        dueDate: null,
        priority: null,
      },
    });
  };

  const handleDeleteClick = (todo: TodoItem) => {
    setTodoToDelete(todo);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setTodoToDelete(null);
  };

  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    isError: categoriesError,
    error: categoriesErrorMsg,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const todoParams: TodoItemQueryParameters = {
    pageNumber: currentPage,
    pageSize: 10,
    categoryId: selectedCategoryId,
  };

  const {
    data: todoData,
    isLoading: todoLoading,
    isError: todoError,
    error: todoErrorMsg,
  } = useQuery({
    queryKey: ["todoItems", currentPage, selectedCategoryId],
    queryFn: () => getTodoItems(todoParams),
    placeholderData: keepPreviousData,
  });

  // Loading state
  if (categoriesLoading || todoLoading) {
    return <div className="p-4">Loading...</div>;
  }

  // Error state
  if (categoriesError || todoError) {
    return (
      <div className="p-4 text-red-600">
        Error: {categoriesErrorMsg?.message || todoErrorMsg?.message}
      </div>
    );
  }

  const categories = categoriesData?.items || [];
  const todoItems = todoData?.items || [];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Todo List</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Categories Section */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-semibold mb-4">
            Categories ({categoriesData?.totalCount || 0})
          </h2>
          <div className="space-y-2">
            <button
              onClick={() => setSelectedCategoryId(undefined)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                selectedCategoryId === undefined
                  ? "bg-blue-100 border-blue-300 border"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              All Categories
            </button>
            {categories.length === 0 && (
              <div className="text-gray-500 italic">No categories found.</div>
            )}
            {categories.map((category: Category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategoryId(category.id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  selectedCategoryId === category.id
                    ? "bg-blue-100 border-blue-300 border"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
                style={{
                  borderLeftColor: category.color,
                  borderLeftWidth: "4px",
                }}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Todo Items Section */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              Todo Items ({todoData?.totalCount || 0})
            </h2>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors flex items-center space-x-2"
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
                <path d="M12 4v16m8-8H4"></path>
              </svg>
              <span>Add Todo</span>
            </button>
          </div>

          {/* Todo Items List */}
          <div className="space-y-3 mb-6">
            {todoItems.length === 0 && (
              <div className="text-gray-500 italic text-center py-8">
                No todo items found.
              </div>
            )}
            {todoItems.map((todo: TodoItem) => (
              <div
                key={todo.id}
                className={`p-4 rounded-lg border transition-colors ${
                  todo.isCompleted
                    ? "bg-green-50 border-green-200"
                    : "bg-white border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() =>
                        handleToggleComplete(todo.id, todo.isCompleted)
                      }
                      className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-200 group ${
                        todo.isCompleted
                          ? "bg-green-500 border-green-500"
                          : "border-gray-300 hover:border-green-400 hover:bg-green-50"
                      } ${
                        updateTodoMutation.isPending &&
                        updateTodoMutation.variables?.id === todo.id
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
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
                    <span
                      className={`font-medium ${
                        todo.isCompleted
                          ? "line-through text-gray-500"
                          : "text-gray-900"
                      }`}
                    >
                      {todo.title}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        todo.isCompleted
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {todo.isCompleted ? "Completed" : "Pending"}
                    </span>
                    <button
                      onClick={() => handleDeleteClick(todo)}
                      className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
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
            ))}
          </div>

          {/* Pagination */}
          {todoData && todoData.totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>

              <div className="flex space-x-1">
                {Array.from(
                  { length: todoData.totalPages },
                  (_, i) => i + 1
                ).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 rounded-lg transition-colors ${
                      currentPage === page
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === todoData.totalPages}
                className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          )}

          {/* Pagination Info */}
          {todoData && (
            <div className="text-center text-sm text-gray-500 mt-4">
              Showing {todoData.items.length} of {todoData.totalCount} items
              (Page {todoData.pageNumber} of {todoData.totalPages})
            </div>
          )}
        </div>
      </div>

      {/* Create Todo Modal */}
      <CreateTodoModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        categories={categories}
      />

      {/* Confirm Delete Modal */}
      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        todoItem={todoToDelete}
      />
    </div>
  );
};

export default TodoListPage;
