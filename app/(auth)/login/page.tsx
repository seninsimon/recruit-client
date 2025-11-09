"use client";

import { useForm } from "@mantine/form";
import { useLoginMutation } from "@/api/mutations/auth/login.mutation";
import { LoginRequest } from "@/services/auth/auth.type";

export default function LoginPage() {
  const { mutate, isPending } = useLoginMutation();

  const form = useForm({
    initialValues: { email: "", password: "" },
    validate: {
      email: (v) => (/^\S+@\S+$/.test(v) ? null : "Enter a valid email"),
      password: (v) => (v.length >= 6 ? null : "Min 6 characters required"),
    },
  });

  const handleSubmit = form.onSubmit((values: LoginRequest) => mutate(values));

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-7">
        <div className="mb-7">
          <h1 className="text-2xl font-semibold text-gray-800 tracking-tight">
            Sign in
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back to the recruitment portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
              {...form.getInputProps("email")}
            />
            {form.errors.email && (
              <p className="text-xs text-red-500 mt-1">{form.errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Your password"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
              {...form.getInputProps("password")}
            />
            {form.errors.password && (
              <p className="text-xs text-red-500 mt-1">
                {form.errors.password}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium py-2.5 rounded-md shadow transition"
            disabled={isPending}
          >
            {isPending ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-4">
          Forgot password?{" "}
          <span className="text-blue-600 cursor-pointer hover:underline">
            Reset
          </span>
        </p>
      </div>
    </div>
  );
}
