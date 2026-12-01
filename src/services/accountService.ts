
import api from "@/lib/api";

export type CustomerAddress = {
  _id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
};

export type CustomerProfile = {
  id: string;
  name: string;
  email: string;
  addresses: CustomerAddress[];
  createdAt: string;
};

export type AddressPayload = Omit<CustomerAddress, "_id">;

type AccountResponse = {
  success: boolean;
  message?: string;
  user?: CustomerProfile;
  addresses?: CustomerAddress[];
};

export const getAccount = async () => {
  const response = await api.get<AccountResponse>("/account");
  return response.data;
};

export const updateProfile = async (payload: {
  name: string;
  email: string;
}) => {
  const response = await api.patch<AccountResponse>(
    "/account/profile",
    payload
  );
  return response.data;
};

export const addAddress = async (payload: AddressPayload) => {
  const response = await api.post<AccountResponse>(
    "/account/addresses",
    payload
  );
  return response.data;
};

export const updateAddress = async (
  addressId: string,
  payload: AddressPayload
) => {
  const response = await api.patch<AccountResponse>(
    `/account/addresses/${addressId}`,
    payload
  );
  return response.data;
};

export const deleteAddress = async (addressId: string) => {
  const response = await api.delete<AccountResponse>(
    `/account/addresses/${addressId}`
  );
  return response.data;
};

export const setDefaultAddress = async (addressId: string) => {
  const response = await api.patch<AccountResponse>(
    `/account/addresses/${addressId}/default`
  );
  return response.data;
};
