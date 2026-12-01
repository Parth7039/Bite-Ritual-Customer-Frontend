
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/services/authService";
import Link from "next/link";
import { Package } from "lucide-react";
import {
  MapPin,
  Plus,
  Pencil,
  Trash2,
  UserRound,
  X,
  Check,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/api";
import {
  getAccount,
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
  type CustomerAddress,
  type AddressPayload,
} from "@/services/accountService";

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
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const handleLogout = async () => {
  try {
    await logoutUser();
  } catch (error) {
    console.error("Logout failed:", error);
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

  const handleDeleteAddress = async (addressId: string) => {
    if (!window.confirm("Are you sure you want to delete this address?")) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      const response = await deleteAddress(addressId);
      setAddresses(response.addresses || []);
      showMessage("Address deleted successfully.");
    } catch {
      setError("Unable to delete this address.");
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

  const fieldClass =
    "mt-2 w-full rounded-xl border border-[#e7e5dc] bg-white px-4 py-3 text-sm text-[#292d29] outline-none focus:border-[#164e41]";

  if (isLoading || loading || !authUser) {
    return (
      <div className="container py-24 text-center text-[#777d75]">
        Loading your account...
      </div>
    );
  }

  return (
    <section className="min-h-[70vh] bg-[#f7f4ec] px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <p className="section-label">CUSTOMER ACCOUNT</p>
          <h1 className="mt-3 text-3xl font-semibold text-[#292d29] sm:text-4xl">
            Account settings
          </h1>
          <p className="mt-2 text-sm text-[#777d75]">
            Manage your personal information and delivery addresses.
          </p>
        </div>

        {(error || success) && (
          <div
            role="status"
            className={`mb-6 rounded-xl p-4 text-sm ${
              error
                ? "bg-red-50 text-red-700"
                : "bg-[#e7f0e5] text-[#164e41]"
            }`}
          >
            {error || success}
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Profile */}
          <div className="h-fit rounded-3xl bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9e5d5] text-[#164e41]">
                  <UserRound size={20} />
                </div>
                <h2 className="text-lg font-semibold text-[#292d29]">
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
                className="text-sm font-semibold text-[#164e41] hover:underline"
              >
                {editingProfile ? "Cancel" : "Edit"}
              </button>
            </div>

            <form onSubmit={handleProfileSave} className="mt-7 space-y-5">
              <div>
                <label className="text-sm font-medium text-[#292d29]">
                  Full name
                </label>
                <input
                  className={fieldClass}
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
                <label className="text-sm font-medium text-[#292d29]">
                  Email address
                </label>
                <input
                  type="email"
                  className={fieldClass}
                  value={profile.email}
                  disabled={!editingProfile}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  required
                />
              </div>

              {editingProfile && (
                <button
                  disabled={saving}
                  className="w-full rounded-full bg-[#164e41] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#103b32] disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save changes"}
                </button>
              )}
            </form>
          </div>

          {/* Addresses */}
          <div className="rounded-3xl bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9e5d5] text-[#164e41]">
                  <MapPin size={20} />
                </div>
                <h2 className="text-lg font-semibold text-[#292d29]">
                  Saved addresses
                </h2>
              </div>

              <button
                type="button"
                onClick={openNewAddressForm}
                className="inline-flex items-center gap-2 rounded-full bg-[#164e41] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#103b32]"
              >
                <Plus size={15} />
                Add new
              </button>
            </div>

            <div className="mt-7 space-y-4">
              {addresses.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#d9d8ce] px-5 py-10 text-center">
                  <MapPin className="mx-auto text-[#777d75]" size={25} />
                  <p className="mt-3 font-medium text-[#292d29]">
                    No saved addresses
                  </p>
                  <p className="mt-1 text-sm text-[#777d75]">
                    Add an address for easier checkout later.
                  </p>
                </div>
              ) : (
                addresses.map((address) => (
                  <article
                    key={address._id}
                    className="rounded-2xl border border-[#e7e5dc] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-[#292d29]">
                        {address.fullName}
                      </p>

                      {address.isDefault && (
                        <span className="rounded-full bg-[#e7f0e5] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#164e41]">
                          Default
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-6 text-[#777d75]">
                      {address.addressLine1}
                      {address.addressLine2 && `, ${address.addressLine2}`}
                      <br />
                      {address.city}, {address.state} - {address.postalCode}
                      <br />
                      {address.country}
                      <br />
                      Phone: {address.phone}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#e7e5dc] pt-4">
                      <button
                        type="button"
                        onClick={() => openEditAddressForm(address)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164e41]"
                      >
                        <Pencil size={13} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteAddress(address._id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600"
                      >
                        <Trash2 size={13} />
                        Delete
                      </button>

                      {!address.isDefault && (
                        <button
                          type="button"
                          onClick={() => handleSetDefault(address._id)}
                          className="text-xs font-semibold text-[#777d75] hover:text-[#164e41]"
                        >
                          Set as default
                        </button>
                      )}
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
        <Link
          href="/account/orders"
          className="inline-flex items-center gap-2 rounded-full bg-[#164E41] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#103B32]"
        >
          <Package size={17} />
          View Order History
        </Link>
                {/* Logout button */}
        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-red-200 px-6 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            Log Out
          </button>
        </div>

        {/* Address form */}
        {showAddressForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-xl sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="section-label">DELIVERY DETAILS</p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#292d29]">
                    {editingId ? "Edit address" : "Add new address"}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddressForm(false)}
                  aria-label="Close address form"
                  className="rounded-full bg-[#f7f4ec] p-2 text-[#292d29]"
                >
                  <X size={19} />
                </button>
              </div>

              <form onSubmit={handleAddressSave} className="mt-7">
                <div className="grid gap-5 sm:grid-cols-2">
                  {(
                    [
                      ["fullName", "Full name"],
                      ["phone", "Phone number"],
                      ["addressLine1", "Address line 1"],
                      ["addressLine2", "Address line 2 (optional)"],
                      ["city", "City"],
                      ["state", "State"],
                      ["postalCode", "PIN code"],
                      ["country", "Country"],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label className="text-sm font-medium text-[#292d29]">
                        {label}
                      </label>
                      <input
                        className={fieldClass}
                        value={addressForm[key] || ""}
                        onChange={(e) =>
                          setAddressForm({
                            ...addressForm,
                            [key]: e.target.value,
                          })
                        }
                        required={key !== "addressLine2"}
                        maxLength={key === "addressLine1" ? 150 : 80}
                      />
                    </div>
                  ))}
                </div>

                <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm text-[#292d29]">
                  <input
                    type="checkbox"
                    checked={addressForm.isDefault}
                    onChange={(e) =>
                      setAddressForm({
                        ...addressForm,
                        isDefault: e.target.checked,
                      })
                    }
                    className="h-4 w-4 accent-[#164e41]"
                  />
                  Set as my default address
                </label>

                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAddressForm(false)}
                    className="rounded-full border border-[#e7e5dc] px-7 py-3 text-sm font-semibold text-[#292d29]"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#164e41] px-7 py-3 text-sm font-semibold text-white hover:bg-[#103b32] disabled:opacity-50"
                  >
                    <Check size={16} />
                    {saving ? "Saving..." : "Save address"}
                  </button>
                  
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
