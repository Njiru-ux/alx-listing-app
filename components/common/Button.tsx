import { ButtonProps } from "@/interfaces";

export default function Button({ label, onClick, className, type = "button", disabled }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[
        "px-4 py-2 rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        className || ""
      ].join(" ")}
    >
      {label}
    </button>
  );
}
