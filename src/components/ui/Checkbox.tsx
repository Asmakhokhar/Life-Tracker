import type { InputHTMLAttributes } from "react";

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
}

function Checkbox({
  label,
  description,
  id,
  className = "",
  ...props
}: CheckboxProps) {
  const checkboxId = id || props.name;

  return (
    <label
      htmlFor={checkboxId}
      className="flex cursor-pointer items-start gap-3"
    >
      <input
        id={checkboxId}
        type="checkbox"
        className={`mt-1 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#71977C] disabled:cursor-not-allowed ${className}`}
        {...props}
      />

      {(label || description) && (
        <span className="flex flex-col gap-1">
          {label && (
            <span className="text-sm font-medium text-[#343B35]">
              {label}
            </span>
          )}

          {description && (
            <span className="text-xs text-[#858B85]">
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}

export default Checkbox;