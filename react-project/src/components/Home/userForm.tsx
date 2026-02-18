import { useUserForm } from "../../hooks/useUserForm";
import type { UserFormProps } from "../../Interface/Interface";
import { TextInput } from "./InputTextFields";
import { Navigation } from "./Navigation";
import { Select } from "./Select";

export function UserForm({ mode, id }: UserFormProps) {
  const { user, errors, isSubmitting, handleChange, handleSubmit } =
    useUserForm(mode, id);

  return (
    <div className="max-w-lg mx-auto py-10 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold">
            {mode === "create" ? "Add" : "Edit"} User
          </h2>
          <p className="text-sm text-gray-500">Fill in the details below.</p>
        </div>
        <Navigation label="Cancel" to="/" variant="ghost" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="border border-gray-200 rounded p-8 bg-white space-y-4"
      >
        <TextInput
          label="Name"
          name="name"
          value={user.name}
          onChange={handleChange}
          placeholder="John Doe"
          error={errors.name}
        />

        <TextInput
          label="Email"
          name="email"
          value={user.email}
          onChange={handleChange}
          placeholder="john@example.com"
          error={errors.email}
        />

        <Select
          label="Role"
          name="role"
          value={user.role || ""}
          onChange={handleChange}
          option={[
            { value: "USER", label: "User" },
            { value: "ADMIN", label: "Admin" },
          ]}
          error={errors.role}
        />

        <div>
          <TextInput
            type="password"
            label="Password"
            name="password"
            value={user.password}
            onChange={handleChange}
            placeholder="******"
            error={errors.password}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 bg-blue-600 text-white rounded font-bold hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : mode === "create"
              ? "Create User"
              : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
