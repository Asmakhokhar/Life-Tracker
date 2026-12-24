import type { TextareaHTMLAttributes } from "react";

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

function Textarea({
  label,
  error,
  helperText,
  id,
  className = "",
  ...props
}: TextareaProps) {
  const textareaId = id || props.name;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-[#343B35]"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? `${textareaId}-error`
            : helperText
              ? `${textareaId}-helper`
              : undefined
        }
        className={`w-full resize-y rounded-xl border bg-[#FCFBF8] px-4 py-3 text-sm text-[#343B35] outline-none transition placeholder:text-[#A0A49F] focus:border-[#8AA693] focus:ring-2 focus:ring-[#DCE8DF] disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? "border-red-400" : "border-[#E7E5DF]"
        } ${className}`}
        {...props}
      />

      {error && (
        <p id={`${textareaId}-error`} className="text-xs text-red-500">
          {error}
        </p>
      )}

      {!error && helperText && (
        <p id={`${textareaId}-helper`} className="text-xs text-[#858B85]">
          {helperText}
        </p>
      )}
    </div>
  );
}

export default Textarea;