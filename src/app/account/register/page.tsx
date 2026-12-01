import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your customer account.",
};

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}