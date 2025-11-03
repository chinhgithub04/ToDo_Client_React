import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../services/categoryService";
import type { Category } from "../types/entities/category";

const TodoListPage = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  if (isLoading) {
    return <div>Loading categories...</div>;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }

  const categories = data?.items || [];

  return (
    <div>
      <h1 className="text-2xl font-bold">My Todo List</h1>

      <div className="mt-4">
        <h2 className="text-xl">Categories ({data?.totalCount || 0})</h2>
        <ul>
          {categories.length === 0 && <li>No categories found.</li>}

          {categories.map((category: Category) => (
            <li key={category.id}>{category.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoListPage;
