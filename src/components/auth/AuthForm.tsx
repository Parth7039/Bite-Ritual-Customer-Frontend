
"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { loginUser, registerUser } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import axios from "axios";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const registerSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type LoginData = z.infer<typeof loginSchema>;
type RegisterData = z.infer<typeof registerSchema>;

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isLogin = mode === "login";
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginData | RegisterData>({
    resolver: zodResolver(isLogin ? loginSchema : registerSchema),
  });

  const onSubmit = async (data: LoginData | RegisterData) => {
    setNotice("");
    setApiError("");

    try{
      const response = isLogin
      ? await loginUser({
          email: data.email,
          password: data.password,
        })
      : await registerUser({
          name: (data as RegisterData).name,
          email: data.email,
          password: data.password,
        });

    if (!response.user) {
      throw new Error("The server did not return customer details.");
    }

    setUser(response.user);
    router.push("/account");
    router.refresh();
    } catch(error: unknown){
      if (axios.isAxiosError(error)) {
      setApiError(
        error.response?.data?.message ||
          "Unable to connect to the authentication service."
      );
    } else {
      setApiError("Something went wrong. Please try again.");
    }
    }
  };

  const fieldClass =
    "mt-2 w-full rounded-xl border border-[#e7e5dc] bg-white px-4 py-3.5 text-sm text-[#292d29] outline-none transition focus:border-[#164e41]";

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#f7f4ec] px-5 py-16">
      <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-sm sm:p-10">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#164e41]">
            CLEAN ORAL CARE
          </p>

          <h1 className="mt-5 text-3xl font-semibold text-[#292d29]">
            {isLogin ? "Welcome back" : "Create your account"}
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#777d75]">
            {isLogin
              ? "Sign in to access your account and manage your orders."
              : "Join us and make managing your oral-care routine simpler."}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="text-sm font-medium text-[#292d29]">
                Full name
              </label>
              <input
                {...register("name" as never)}
                placeholder="Your full name"
                className={fieldClass}
              />
              {"name" in errors && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.name?.message as string}
                </p>
              )}
            </div>
          )}

          <div>
            <label className="text-sm font-medium text-[#292d29]">
              Email address
            </label>
            <input
              {...register("email")}
              type="email"
              placeholder="you@example.com"
              className={fieldClass}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-[#292d29]">
              Password
            </label>

            <div className="relative">
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                placeholder="Minimum 8 characters"
                className={`${fieldClass} pr-12`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#777d75]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-xs text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {!isLogin && (
            <div>
              <label className="text-sm font-medium text-[#292d29]">
                Confirm password
              </label>
              <input
                {...register("confirmPassword" as never)}
                type="password"
                placeholder="Re-enter your password"
                className={fieldClass}
              />
              {"confirmPassword" in errors && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.confirmPassword?.message as string}
                </p>
              )}
            </div>
          )}

          {isLogin && (
            <div className="flex justify-end">
              <Link
                href="/account/forgot-password"
                className="text-xs font-medium text-[#164e41] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          )}

          {notice && (
            <p className="rounded-xl bg-[#f7f4ec] p-3 text-xs leading-5 text-[#777d75]">
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-[#164e41] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#103b32] disabled:opacity-60"
          >
            {isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-[#777d75]">
          {isLogin ? "New to our store?" : "Already have an account?"}{" "}
          <Link
            href={isLogin ? "/account/register" : "/account/login"}
            className="font-semibold text-[#164e41] hover:underline"
          >
            {isLogin ? "Create an account" : "Sign in"}
          </Link>
        </div>
      </div>
    </section>
  );
}
