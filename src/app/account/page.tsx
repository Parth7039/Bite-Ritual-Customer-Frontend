
import type { Metadata } from "next";
import AccountManagement from "@/components/account/AccountManagement";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your customer profile and saved delivery addresses.",
};

export default function AccountPage() {
  return <AccountManagement />;
}
