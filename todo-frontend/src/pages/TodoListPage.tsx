import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { getCategories } from "../services/categoryService";
import { getTodoItems, updateTodoItem } from "../services/todoItemService";
import type { Category } from "../types/entities/category";
import type {
  TodoItem,
  TodoItemQueryParameters,
} from "../types/entities/todoItem";
import toast from "react-hot-toast";
import CreateTodoModal from "../components/todo/CreateTodoModal";
import EditTodoModal from "../components/todo/EditTodoModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import TodoList from "../components/todo/TodoList";

const TodoListPage = () => {
  const { view } = useParams<{ view?: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategoryId, setSelectedCategoryId] = useState<
    string | undefined
  >(undefined);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState<TodoItem | null>(null);
  const [todoToEdit, setTodoToEdit] = useState<TodoItem | null>(null);

  const queryClient = useQueryClient();

  // Determine page title and filter based on route
  const getPageConfig = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (view) {
      case "today":
        return {
          title: "Today's Tasks",
          filter: {
            isCompleted: false,
          },
        };
      case "upcoming":
        return {
          title: "Upcoming Tasks",
          filter: {
            isCompleted: false,
          },
        };
      case "completed":
        return {
          title: "Completed Tasks",
          filter: {
            isCompleted: true,
          },
        };
      case "categories":
        return {
          title: "Categories",
          filter: {},
        };
      default:
        return {
          title: "My Todo List",
          filter: {},
        };
    }
  };

  const pageConfig = getPageConfig();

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

  const handleEditClick = (todo: TodoItem) => {
    setTodoToEdit(todo);
    setIsEditModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setTodoToDelete(null);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setTodoToEdit(null);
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
    ...pageConfig.filter,
  };

  const {
    data: todoData,
    isLoading: todoLoading,
    isError: todoError,
    error: todoErrorMsg,
  } = useQuery({
    queryKey: ["todoItems", currentPage, selectedCategoryId, view],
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
      <h1 className="text-3xl font-bold mb-8">{pageConfig.title}</h1>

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
          <TodoList
            todos={todoItems}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDeleteClick}
            onEdit={handleEditClick}
            isUpdating={updateTodoMutation.isPending}
            updatingTodoId={updateTodoMutation.variables?.id}
          />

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

      {/* Edit Todo Modal */}
      {todoToEdit && (
        <EditTodoModal
          isOpen={isEditModalOpen}
          onClose={handleCloseEditModal}
          categories={categories}
          todoId={todoToEdit.id}
        />
      )}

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
