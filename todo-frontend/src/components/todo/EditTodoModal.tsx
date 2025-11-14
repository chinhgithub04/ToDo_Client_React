import { useForm, type SubmitHandler } from "react-hook-form";
import type { Category } from "../../types/entities/category";
import type { UpdateTodoItem } from "../../types/entities/todoItem";
import { Priority } from "../../types/enums";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getTodoItemById,
  updateTodoItem,
} from "../../services/todoItemService";
import toast from "react-hot-toast";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Fragment } from "react/jsx-runtime";
import { useEffect } from "react";

interface EditTodoModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  todoId: string;
}

const EditTodoModal = ({
  isOpen,
  onClose,
  categories,
  todoId,
}: EditTodoModalProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, dirtyFields },
    reset,
    watch,
  } = useForm<UpdateTodoItem>({
    defaultValues: {
      title: null,
      description: null,
      categoryId: null,
      dueDate: null,
      priority: null,
      isCompleted: null,
    },
  });

  const watchedTitle = watch("title");

  const queryClient = useQueryClient();

  const {
    data: todoItem,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["todoItem", todoId],
    queryFn: () => getTodoItemById(todoId),
    enabled: isOpen && !!todoId,
  });

  useEffect(() => {
    if (todoItem) {
      const formattedDate = todoItem.dueDate
        ? new Date(todoItem.dueDate).toISOString().slice(0, 16)
        : null;

      reset({
        title: todoItem.title,
        description: todoItem.description,
        categoryId:
          todoItem.categoryId || "00000000-0000-0000-0000-000000000000",
        dueDate: formattedDate,
        priority: todoItem.priority,
        isCompleted: todoItem.isCompleted,
      });
    }
  }, [todoItem, reset]);

  const updateTodoMutation = useMutation({
    mutationFn: updateTodoItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todoItems"] });
      queryClient.invalidateQueries({ queryKey: ["todoItem", todoId] });
      toast.success("Todo item updated successfully!");
      reset();
      onClose();
    },

    onError: (error: Error) => {
      toast.error(`Failed to update todo item: ${error.message}`);
    },
  });

  const onSubmit: SubmitHandler<UpdateTodoItem> = (data) => {
    const payload: Partial<UpdateTodoItem> = {};

    if (dirtyFields.title) {
      payload.title = data.title ? data.title.trim() : null;
    }
    if (dirtyFields.description) {
      payload.description = data.description ? data.description.trim() : null;
    }
    if (dirtyFields.categoryId) {
      payload.categoryId = data.categoryId;
    }
    if (dirtyFields.dueDate) {
      payload.dueDate = data.dueDate
        ? new Date(data.dueDate).toISOString()
        : null;
    }
    if (dirtyFields.priority) {
      payload.priority =
        data.priority !== null && data.priority !== undefined
          ? (Number(data.priority) as Priority)
          : null;
    }
    if (dirtyFields.isCompleted) {
      payload.isCompleted = data.isCompleted;
    }

    updateTodoMutation.mutate({ id: todoId, data: payload });
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={handleClose}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/70 bg-opacity-25" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-0"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <DialogTitle
                  as="h3"
                  className="text-lg font-medium leading-6 text-gray-900 mb-4"
                >
                  Edit Todo
                </DialogTitle>

                {isLoading && (
                  <div className="flex items-center justify-center py-8">
                    <svg
                      className="animate-spin h-8 w-8 text-blue-600"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                  </div>
                )}

                {isError && (
                  <div className="text-red-600 text-center py-4">
                    Failed to load todo item details
                  </div>
                )}

                {!isLoading && !isError && todoItem && (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Title Field */}
                    <div>
                      <label
                        htmlFor="title"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Title *
                      </label>
                      <input
                        type="text"
                        id="title"
                        {...register("title", {
                          required: "Title is required",
                          maxLength: {
                            value: 500,
                            message: "Title cannot exceed 500 characters",
                          },
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter todo title"
                        required
                      />
                      {errors.title && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.title.message}
                        </p>
                      )}
                    </div>

                    {/* Description Field */}
                    <div>
                      <label
                        htmlFor="description"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Description
                      </label>
                      <textarea
                        id="description"
                        {...register("description", {
                          maxLength: {
                            value: 2000,
                            message:
                              "Description cannot exceed 2000 characters",
                          },
                        })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y min-h-20 h-20"
                        placeholder="Enter todo description (optional)"
                      />
                      {errors.description && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.description.message}
                        </p>
                      )}
                    </div>

                    {/* Category Field */}
                    <div>
                      <label
                        htmlFor="category"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Category
                      </label>
                      <select
                        id="category"
                        {...register("categoryId")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="00000000-0000-0000-0000-000000000000">
                          No Category
                        </option>
                        {categories.map((category) => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Due Date Field */}
                    <div>
                      <label
                        htmlFor="dueDate"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Due Date
                      </label>
                      <input
                        type="datetime-local"
                        id="dueDate"
                        {...register("dueDate")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      {errors.dueDate && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.dueDate.message}
                        </p>
                      )}
                    </div>

                    {/* Priority Field */}
                    <div>
                      <label
                        htmlFor="priority"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Priority
                      </label>
                      <select
                        id="priority"
                        {...register("priority", {
                          setValueAs: (value) => (value ? Number(value) : null),
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value={Priority.Low}>Low</option>
                        <option value={Priority.Medium}>Medium</option>
                        <option value={Priority.High}>High</option>
                        <option value={Priority.Urgent}>Urgent</option>
                      </select>
                    </div>

                    {/* Completion Status Field */}
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="isCompleted"
                        {...register("isCompleted")}
                        className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label
                        htmlFor="isCompleted"
                        className="ml-2 block text-sm font-medium text-gray-700"
                      >
                        Mark as completed
                      </label>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={handleClose}
                        disabled={updateTodoMutation.isPending}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={
                          updateTodoMutation.isPending ||
                          !watchedTitle ||
                          (typeof watchedTitle === "string" &&
                            watchedTitle.trim().length === 0)
                        }
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                      >
                        {updateTodoMutation.isPending && (
                          <svg
                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                        )}
                        <span>
                          {updateTodoMutation.isPending
                            ? "Updating..."
                            : "Update Todo"}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default EditTodoModal;
