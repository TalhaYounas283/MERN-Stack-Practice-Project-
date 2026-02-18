import type { ButtonProps } from "../../Interface/Interface";
import { baseStyles, variants } from "../../Interface/Interface";


export function Button({ label, onClick, variant = "secondary" }: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {label}
    </button>
  );
}
