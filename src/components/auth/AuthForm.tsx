"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import axios from "axios";
import { loginUser, registerUser } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import {
  FadeIn,
  FloatingAccent,
  HeadlineReveal,
} from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/Button";
import { FieldLabel, TextInput } from "@/components/ui/Input";
import { StatusAlert } from "@/components/ui/StatusAlert";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const registerSchema = z
  .object({
    name: z.string().min(2, "Please enter your name"),
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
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
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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
    setApiError("");

    try {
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
    } catch (error: unknown) {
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

  return (
    <section className="relative overflow-hidden bg-[#F7F4EC] py-12 editorial-grid-bg sm:py-16 lg:py-20">
      <div className="container max-w-5xl">
        <div className="grid overflow-hidden rounded-2xl border border-[#DCD8CC] bg-white shadow-[0_30px_70px_-34px_rgba(20,24,21,0.3)] lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Bold Brand Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#141815] p-8 text-[#F7F4EC] dark-grid-bg sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-[#C8EB78]/15"
            />

            <div className="relative">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8EB78]">
                <span className="h-2 w-2 rounded-full bg-[#C8EB78]" />
                Bite Ritual Account
              </p>

              <HeadlineReveal delay={0.05}>
                <h1 className="font-display mt-5 text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-[#F7F4EC] sm:text-5xl">
                  {isLogin ? (
                    <>
                      Welcome{" "}
                      <span className="font-editorial italic font-normal text-[#C8EB78]">
                        back.
                      </span>
                    </>
                  ) : (
                    <>
                      Start your{" "}
                      <span className="font-editorial italic font-normal text-[#C8EB78]">
                        ritual.
                      </span>
                    </>
                  )}
                </h1>
              </HeadlineReveal>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
                {isLogin
                  ? "Sign in to access your account, saved delivery addresses and order tracking."
                  : "Create your customer account to manage your deliveries and orders in one place."}
              </p>
            </div>

            <FloatingAccent duration={6} distance={5} className="mt-10">
              <div className="rounded-xl border border-white/12 bg-[#1B221D] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#164E41] text-[#C8EB78]">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8EB78]">
                      Everyday Oral Care
                    </p>
                    <p className="mt-0.5 text-xs text-white/65">
                      Small choices. Thoughtful routines.
                    </p>
                  </div>
                </div>
              </div>
            </FloatingAccent>
          </div>

          {/* Right Auth Form */}
          <FadeIn className="p-7 sm:p-10 lg:p-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#171B18] sm:text-3xl">
              {isLogin ? "Sign in" : "Create account"}
            </h2>

            <p className="mt-2 text-sm text-[#5D635B]">
              {isLogin
                ? "Enter your email and password to continue."
                : "Fill in your details below to register."}
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-5">
              {apiError && (
                <StatusAlert variant="error">{apiError}</StatusAlert>
              )}

              {!isLogin && (
                <div>
                  <FieldLabel htmlFor="auth-name">Full name</FieldLabel>
                  <TextInput
                    id="auth-name"
                    {...register("name" as never)}
                    placeholder="Your full name"
                  />
                  {"name" in errors && (
                    <p className="mt-1.5 text-xs text-red-600">
                      {errors.name?.message as string}
                    </p>
                  )}
                </div>
              )}

              <div>
                <FieldLabel htmlFor="auth-email">Email address</FieldLabel>
                <TextInput
                  id="auth-email"
                  {...register("email")}
                  type="email"
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <FieldLabel htmlFor="auth-password" className="mb-0">
                    Password
                  </FieldLabel>

                  {isLogin && (
                    <Link
                      href="/account/forgot-password"
                      className="text-xs font-semibold text-[#164E41] hover:underline"
                    >
                      Forgot password?
                    </Link>
                  )}
                </div>

                <div className="relative">
                  <TextInput
                    id="auth-password"
                    {...register("password")}
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    className="pr-12"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#5D635B] transition hover:bg-[#F7F4EC] hover:text-[#164E41]"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {!isLogin && (
                <div>
                  <FieldLabel htmlFor="auth-confirm-password">
                    Confirm password
                  </FieldLabel>

                  <div className="relative">
                    <TextInput
                      id="auth-confirm-password"
                      {...register("confirmPassword" as never)}
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re-enter your password"
                      className="pr-12"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#5D635B] transition hover:bg-[#F7F4EC] hover:text-[#164E41]"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>
                  </div>

                  {"confirmPassword" in errors && (
                    <p className="mt-1.5 text-xs text-red-600">
                      {errors.confirmPassword?.message as string}
                    </p>
                  )}
                </div>
              )}

              <Button
                type="submit"
                variant="charcoal"
                size="lg"
                loading={isSubmitting}
                className="mt-2 w-full py-4"
              >
                {isLogin ? "Sign In" : "Create Account"}
                {!isSubmitting && <ArrowRight size={16} />}
              </Button>
            </form>

            <div className="mt-8 border-t border-[#E5E2D8] pt-6 text-center text-sm text-[#5D635B]">
              {isLogin ? "New to Bite Ritual?" : "Already have an account?"}{" "}
              <Link
                href={isLogin ? "/account/register" : "/account/login"}
                className="font-bold text-[#164E41] hover:underline"
              >
                {isLogin ? "Create an account" : "Sign in"}
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
