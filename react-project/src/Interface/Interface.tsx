export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role?: "ADMIN" | "USER";
}

export interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  role?: string;
}

export interface UserFormProps {
  mode: "create" | "update";
  id?: string;
}

export interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary" | "danger" | "ghost";
}

export interface NavigationProps {
  to: string;
  label: string;
  variant?: "primary" | "secondary" | "danger" | "ghost";
}

export interface AuthToken {
  id: number;
  email: string;
  role: string;
  token: string;
}

export interface AuthContextType {
  token: AuthToken | null;
  login: (authToken: AuthToken) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

export const baseStyles =
  "px-4 py-2 rounded border text-sm font-medium transition-colors inline-flex items-center justify-center gap-2";

export const variants = {
  primary: "bg-blue-600 text-white border-blue-600 hover:bg-blue-700",
  secondary: "bg-white text-gray-700 border-gray-300 hover:bg-gray-50",
  danger: "bg-white text-red-600 border-red-200 hover:bg-red-50",
  ghost: "bg-transparent text-gray-500 border-transparent hover:text-gray-900",
};

export interface TextInputProps {
  type?: string;
  label: string;
  name: string;
  value: string;
  placeholder?: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export interface DropdownOption {
  label: string;
  value: string;
  name: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  option: { value: string; label: string }[];
  error?: string;
}
