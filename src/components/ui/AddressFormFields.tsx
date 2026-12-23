import type { AddressPayload } from "@/services/accountService";
import { FieldLabel, TextInput } from "./Input";

const ADDRESS_FIELDS: readonly [keyof Omit<AddressPayload, "isDefault">, string][] =
  [
    ["fullName", "Full name"],
    ["phone", "Phone number"],
    ["addressLine1", "Address line 1"],
    ["addressLine2", "Address line 2 (optional)"],
    ["city", "City"],
    ["state", "State"],
    ["postalCode", "PIN code"],
    ["country", "Country"],
  ];

export function AddressFormFields({
  addressForm,
  onChange,
  defaultLabel = "Set as default address",
  idPrefix = "address",
}: {
  addressForm: AddressPayload;
  onChange: (next: AddressPayload) => void;
  defaultLabel?: string;
  idPrefix?: string;
}) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {ADDRESS_FIELDS.map(([key, label]) => (
          <div
            key={key}
            className={key === "addressLine1" || key === "addressLine2" ? "sm:col-span-2" : undefined}
          >
            <FieldLabel htmlFor={`${idPrefix}-${key}`}>{label}</FieldLabel>
            <TextInput
              id={`${idPrefix}-${key}`}
              value={addressForm[key] || ""}
              onChange={(event) =>
                onChange({
                  ...addressForm,
                  [key]: event.target.value,
                })
              }
              required={key !== "addressLine2"}
              maxLength={key === "addressLine1" ? 150 : 80}
            />
          </div>
        ))}
      </div>

      <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm text-[#292D29]">
        <input
          type="checkbox"
          checked={addressForm.isDefault}
          onChange={(event) =>
            onChange({
              ...addressForm,
              isDefault: event.target.checked,
            })
          }
          className="h-4 w-4 rounded border-[#E5E2D8] accent-[#164E41]"
        />
        {defaultLabel}
      </label>
    </>
  );
}
