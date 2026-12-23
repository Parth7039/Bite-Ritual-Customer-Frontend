"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  Check,
  LogOut,
  MapPin,
  Package,
  Pencil,
  Plus,
  Trash2,
  UserRound,
} from "lucide-react";
import { logoutUser } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import {
  addAddress,
  deleteAddress,
  getAccount,
  setDefaultAddress,
  updateAddress,
  updateProfile,
  type AddressPayload,
  type CustomerAddress,
} from "@/services/accountService";
import { AddressCard } from "@/components/ui/AddressCard";
import { AddressFormFields } from "@/components/ui/AddressFormFields";
import { Button, LinkButton } from "@/components/ui/Button";
import { FieldLabel, TextInput } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { AccountSkeleton } from "@/components/ui/Skeleton";
import { StatusAlert } from "@/components/ui/StatusAlert";
import { FadeIn } from "@/components/motion/MotionPrimitives";

const emptyAddress: AddressPayload = {
  fullName: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
  isDefault: false,
};

export default function AccountManagement() {
  const router = useRouter();

  const authUser = useAuthStore((state) => state.user);
  const setAuthUser = useAuthStore((state) => state.setUser);
  const isLoading = useAuthStore((state) => state.isLoading);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [addressForm, setAddressForm] = useState<AddressPayload>(emptyAddress);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [editingProfile, setEditingProfile] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      useAuthStore.getState().logout();
      router.push("/account/login");
      router.refresh();
    }
  };

  useEffect(() => {
    if (!isLoading && !authUser) {
      router.replace("/account/login");
    }
  }, [isLoading, authUser, router]);

  useEffect(() => {
    if (!authUser) return;

    let active = true;

    getAccount()
      .then((response) => {
        if (!active || !response.user) return;

        setProfile({
          name: response.user.name,
          email: response.user.email,
        });

        setAddresses(response.user.addresses || []);
      })
      .catch(() => {
        if (active) {
          setError("Unable to load your account details.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authUser]);

  const showMessage = (message: string) => {
    setError("");
    setSuccess(message);
  };

  const handleProfileSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await updateProfile(profile);

      if (response.user) {
        setProfile({
          name: response.user.name,
          email: response.user.email,
        });

        setAuthUser({
          id: response.user.id,
          name: response.user.name,
          email: response.user.email,
        });
      }

      setEditingProfile(false);
      showMessage("Profile updated successfully.");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message || "Unable to update your profile."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  const openNewAddressForm = () => {
    setAddressForm({
      ...emptyAddress,
      isDefault: addresses.length === 0,
    });
    setEditingId(null);
    setShowAddressForm(true);
    setError("");
    setSuccess("");
  };

  const openEditAddressForm = (address: CustomerAddress) => {
    setAddressForm({
      fullName: address.fullName,
      phone: address.phone,
      addressLine1: address.addressLine1,
      addressLine2: address.addressLine2 || "",
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      country: address.country,
      isDefault: address.isDefault,
    });

    setEditingId(address._id);
    setShowAddressForm(true);
    setError("");
    setSuccess("");
  };

  const handleAddressSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = editingId
        ? await updateAddress(editingId, addressForm)
        : await addAddress(addressForm);

      setAddresses(response.addresses || []);
      setShowAddressForm(false);
      setEditingId(null);
      setAddressForm(emptyAddress);

      showMessage(
        editingId
          ? "Address updated successfully."
          : "Address added successfully."
      );
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message || "Unable to save your address."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDeleteAddress = async () => {
    if (!deleteTargetId) return;

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await deleteAddress(deleteTargetId);
      setAddresses(response.addresses || []);
      setDeleteTargetId(null);
      showMessage("Address deleted successfully.");
    } catch {
      setError("Unable to delete this address.");
    } finally {
      setSaving(false);
    }
  };

  const handleSetDefault = async (addressId: string) => {
    setError("");
    setSuccess("");

    try {
      const response = await setDefaultAddress(addressId);
      setAddresses(response.addresses || []);
      showMessage("Default address updated.");
    } catch {
      setError("Unable to update your default address.");
    }
  };

  if (isLoading || loading || !authUser) {
    return (
      <section className="min-h-[70vh] bg-[#F7F4EC]">
        <AccountSkeleton />
      </section>
    );
  }

  return (
    <section className="min-h-[75vh] bg-[#F7F4EC]">
      {/* Dark Architectural Account Banner */}
      <div className="border-b border-[#252B26] bg-[#141815] py-12 text-[#F7F4EC] dark-grid-bg sm:py-16">
        <div className="container max-w-5xl">
          <FadeIn>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8EB78]">
                  <span className="h-2 w-2 rounded-full bg-[#C8EB78]" />
                  Customer Account
                </p>

                <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.03em] text-[#F7F4EC] sm:text-5xl">
                  Hello,{" "}
                  <span className="font-editorial italic font-normal text-[#C8EB78]">
                    {profile.name || authUser.name}
                  </span>
                </h1>

                <p className="mt-2 text-sm text-white/70">
                  Manage your personal information, saved addresses and orders.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <LinkButton href="/account/orders" variant="lime">
                  <Package size={15} />
                  Order History
                </LinkButton>

                <Button
                  variant="outlineLight"
                  onClick={handleLogout}
                  className="border-red-400/40 text-red-200 hover:border-red-300 hover:bg-red-500/15 hover:text-white"
                >
                  <LogOut size={15} />
                  Log Out
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="container max-w-5xl py-10 sm:py-14">
        {(error || success) && (
          <div className="mb-7">
            <StatusAlert variant={error ? "error" : "success"}>
              {error || success}
            </StatusAlert>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-start">
          {/* Profile Card */}
          <FadeIn>
            <div className="rounded-2xl border border-[#DCD8CC] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-[#ECE8DC] pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                    <UserRound size={19} />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#171B18]">
                    Personal details
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEditingProfile(!editingProfile);
                    setError("");
                    setSuccess("");
                  }}
                  className="rounded-full border border-[#DCD8CC] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#171B18] transition hover:border-[#141815] hover:bg-[#141815] hover:text-[#C8EB78]"
                >
                  {editingProfile ? "Cancel" : "Edit"}
                </button>
              </div>

              <form onSubmit={handleProfileSave} className="mt-6 space-y-5">
                <div>
                  <FieldLabel htmlFor="account-name">Full name</FieldLabel>
                  <TextInput
                    id="account-name"
                    value={profile.name}
                    disabled={!editingProfile}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    required
                    minLength={2}
                    maxLength={80}
                  />
                </div>

                <div>
                  <FieldLabel htmlFor="account-email">Email address</FieldLabel>
                  <TextInput
                    id="account-email"
                    type="email"
                    value={profile.email}
                    disabled={!editingProfile}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    required
                  />
                </div>

                {editingProfile && (
                  <Button
                    type="submit"
                    variant="charcoal"
                    loading={saving}
                    className="w-full py-3.5"
                  >
                    {saving ? "Saving..." : "Save changes"}
                  </Button>
                )}
              </form>
            </div>
          </FadeIn>

          {/* Saved Addresses Card */}
          <FadeIn delay={0.08}>
            <div className="rounded-2xl border border-[#DCD8CC] bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE8DC] pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                    <MapPin size={19} />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#171B18]">
                    Saved addresses
                  </h2>
                </div>

                <Button size="sm" variant="charcoal" onClick={openNewAddressForm}>
                  <Plus size={14} />
                  Add new
                </Button>
              </div>

              <div className="mt-6 space-y-4">
                {addresses.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#C7C2B4] bg-[#FCFAF4] px-5 py-10 text-center">
                    <MapPin className="mx-auto text-[#5D635B]" size={24} />
                    <p className="mt-3 font-semibold text-[#171B18]">
                      No saved addresses
                    </p>
                    <p className="mt-1 text-sm text-[#5D635B]">
                      Add an address for easier checkout later.
                    </p>
                  </div>
                ) : (
                  addresses.map((address) => (
                    <AddressCard
                      key={address._id}
                      address={address}
                      actions={
                        <>
                          <button
                            type="button"
                            onClick={() => openEditAddressForm(address)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#164E41] transition hover:underline"
                          >
                            <Pencil size={13} />
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteTargetId(address._id)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-red-600 transition hover:underline"
                          >
                            <Trash2 size={13} />
                            Delete
                          </button>

                          {!address.isDefault && (
                            <button
                              type="button"
                              onClick={() => handleSetDefault(address._id)}
                              className="ml-auto text-xs font-bold text-[#5D635B] transition hover:text-[#164E41]"
                            >
                              Set as default
                            </button>
                          )}
                        </>
                      }
                    />
                  ))
                )}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Add / Edit Address Modal */}
        <Modal
          open={showAddressForm}
          onClose={() => setShowAddressForm(false)}
          disableClose={saving}
          eyebrow="Delivery Details"
          title={editingId ? "Edit address" : "Add new address"}
          maxWidth="max-w-2xl"
        >
          <form onSubmit={handleAddressSave}>
            <AddressFormFields
              addressForm={addressForm}
              onChange={setAddressForm}
              defaultLabel="Set as my default address"
              idPrefix="account-modal"
            />

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                variant="ghost"
                onClick={() => setShowAddressForm(false)}
                disabled={saving}
              >
                Cancel
              </Button>

              <Button type="submit" variant="charcoal" loading={saving}>
                <Check size={15} />
                {saving ? "Saving..." : "Save address"}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          open={!!deleteTargetId}
          onClose={() => setDeleteTargetId(null)}
          disableClose={saving}
          eyebrow="Confirm Removal"
          title="Delete this address?"
          maxWidth="max-w-md"
        >
          <p className="text-sm leading-6 text-[#5D635B]">
            Are you sure you want to remove this saved delivery address from
            your account?
          </p>

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              variant="ghost"
              onClick={() => setDeleteTargetId(null)}
              disabled={saving}
            >
              Keep Address
            </Button>

            <Button
              variant="danger"
              loading={saving}
              onClick={handleConfirmDeleteAddress}
            >
              {saving ? "Deleting..." : "Yes, Delete"}
            </Button>
          </div>
        </Modal>
      </div>
    </section>
  );
}
