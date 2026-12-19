import { useId } from "react";
import type { InputHTMLAttributes } from "react";

export interface FormFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  /** Підпис поля. Завжди стоїть над полем. */
  label: string;
  /** Показує стан помилки: межа danger, іконка й текст помилки під полем. */
  error?: boolean;
  /** Текст помилки під полем. Показується, лише коли `error` увімкнено. */
  errorText?: string;
}

const inputBase =
  "w-full px-4 py-3 font-body text-body text-ink " +
  "border-2 rounded-control " +
  "placeholder:text-ink-muted " +
  "focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Заповнене поле (підказка вже не видна) має заливку canvas. При наведенні заливка line,
// але у фокусі (під час друкування) завжди canvas.
const inputDefault =
  "bg-surface border-accent not-placeholder-shown:bg-canvas " +
  "hover:bg-line not-placeholder-shown:hover:bg-line " +
  "focus:bg-canvas focus:hover:bg-canvas not-placeholder-shown:focus:hover:bg-canvas";
const inputError =
  "bg-canvas border-danger hover:bg-line focus:bg-canvas focus:hover:bg-canvas";
const inputDisabled =
  "bg-canvas border-ink-muted text-ink-muted cursor-not-allowed";

/**
 * Поле форми: текстове поле з підписом над ним. Стани: default, hover, focus,
 * заповнене, помилка і disabled.
 */
export function FormField({
  label,
  error = false,
  errorText,
  disabled = false,
  className = "",
  ...rest
}: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const showError = error && !disabled;

  const stateStyle = disabled
    ? inputDisabled
    : showError
      ? inputError
      : inputDefault;

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className={`font-head text-control ${disabled ? "text-ink-muted" : "text-ink"}`}
      >
        {label}
      </label>
      <input
        {...rest}
        id={id}
        placeholder={rest.placeholder ?? " "}
        disabled={disabled}
        aria-invalid={showError || undefined}
        aria-describedby={showError && errorText ? errorId : rest["aria-describedby"]}
        className={`${inputBase} ${stateStyle} ${className}`.trim()}
      />
      {showError && errorText ? (
        <p
          id={errorId}
          className="flex items-start gap-2 font-body text-body text-danger"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-6 shrink-0"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 7v6M12 16.5v.5" />
          </svg>
          <span>{errorText}</span>
        </p>
      ) : null}
    </div>
  );
}
