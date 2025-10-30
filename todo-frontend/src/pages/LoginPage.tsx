import { useForm, type SubmitHandler } from "react-hook-form";
import type { Login } from "../types/api/auth";
import { loginUser } from "../services/authService";
import toast from "react-hot-toast";
import { useAuth } from "../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const LoginPage = () => {
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string>("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Login>();

  const onSubmit: SubmitHandler<Login> = async (data) => {
    setIsLoading(true);
    setLoginError("");

    try {
      const response = await loginUser(data);

      if (response.isSuccess && response.data) {
        toast.success("Login successful!");
        setAuth(response.data);
        navigate("/");
      } else {
        const errorMsg =
          response.errors?.join(", ") ||
          response.message ||
          "Invalid email or password";
        setLoginError(errorMsg);
      }
    } catch (error: any) {
      console.error(error);
      const errorMsg =
        error.response?.data?.errors ||
        error.message ||
        "Invalid email or password";
      setLoginError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
        <div>
          <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-center text-gray-600">
            Join us to get started with your todo list
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-blue-500 transition-colors ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              {...register("email", {
                required: "Email is required",
                maxLength: {
                  value: 100,
                  message: "Email cannot exceed 100 characters",
                },
                pattern: {
                  value: emailRegex,
                  message: "Please enter a valid email address",
                },
              })}
              placeholder="Enter your email address"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-blue-500 transition-colors ${
                errors.password || loginError
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
              {...register("password", {
                required: "Password is required",
              })}
              placeholder="Password"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
            {loginError && !errors.password && (
              <p className="mt-1 text-sm text-red-600">{loginError}</p>
            )}
          </div>

          {/* Login button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full cursor-pointer bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-offset-2 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue-600 hover:text-blue-500 font-medium"
              >
                Sign up
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
