import { useForm, type SubmitHandler } from "react-hook-form";
import type { Register } from "../types/api/auth";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { toast } from "react-hot-toast";
import { useState } from "react";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Register>();

  const onSubmit: SubmitHandler<Register> = async (data) => {
    setIsLoading(true);

    try {
      const response = await registerUser(data);

      if (response.isSuccess) {
        toast.success("Registration successful! You can now log in.");

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        const errorMsg = response.errors?.join("\n") || response.message;
        toast.error(`Registration failed: ${errorMsg}`);
      }
    } catch (error: any) {
      console.error(error);
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "An unexpected error occurred";
      toast.error(`Error: ${errorMsg}`);
    } finally {
      setIsLoading(false);
    }
  };

  const nameRegex = /^[\p{L}\s\-']+$/u;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const password = watch("password");

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
        <div>
          <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
            Create Account
          </h1>
          <p className="text-center text-gray-600">
            Join us to get started with your todo list
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name
              </label>
              <input
                type="text"
                className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-blue-500 transition-colors ${
                  errors.firstName ? "border-red-500" : "border-gray-300"
                }`}
                {...register("firstName", {
                  required: "First name is required",
                  maxLength: {
                    value: 50,
                    message: "First name cannot exceed 50 characters",
                  },
                  pattern: {
                    value: nameRegex,
                    message:
                      "First name should only contain letters, spaces, hyphens and apostrophes",
                  },
                })}
                placeholder="First Name"
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name
              </label>
              <input
                type="text"
                className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-blue-500 transition-colors ${
                  errors.lastName ? "border-red-500" : "border-gray-300"
                }`}
                {...register("lastName", {
                  required: "Last name is required",
                  maxLength: {
                    value: 50,
                    message: "Last name cannot exceed 50 characters",
                  },
                  pattern: {
                    value: nameRegex,
                    message:
                      "Last name should only contain letters, spaces, hyphens and apostrophes",
                  },
                })}
                placeholder="Last Name"
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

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
              <p className="mt-1 text-sm text-red-600">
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
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters long",
                },
                maxLength: {
                  value: 100,
                  message: "Password cannot exceed 100 characters",
                },
                pattern: {
                  value: passwordRegex,
                  message:
                    "Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character",
                },
              })}
              placeholder="Password"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-blue-500 transition-colors ${
                errors.confirmPassword ? "border-red-500" : "border-gray-300"
              }`}
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
              placeholder="Confirm password"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-600">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full cursor-pointer bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-offset-2 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? "Loading..." : "Create Account"}
          </button>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 hover:text-blue-500 font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
