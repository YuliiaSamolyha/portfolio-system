import { useId } from "react";
import type { ButtonHTMLAttributes, MouseEvent } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> {
  /** Вигляд: `primary` — заливка accent, `secondary` — без заливки з межею accent. */
  variant?: ButtonVariant;
  /** Розмір: `md` — звичайний, `lg` — великий. */
  size?: ButtonSize;
  /** Вимкнена кнопка. Лишається у фокусі (aria-disabled), клік нічого не робить. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою, чому вона недоступна. Зв'язане через aria-describedby. */
  disabledReason?: string;
}

const base =
  "font-head text-control rounded-control border-2 cursor-pointer " +
  "focus-visible:outline-4 focus-visible:outline-ink";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent border-accent text-ink hover:bg-line",
  secondary: "bg-transparent border-accent text-ink hover:bg-line",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-2",
  lg: "px-8 py-3",
};

const disabledStyle =
  "bg-surface border-line text-ink-muted cursor-not-allowed";

/**
 * Кнопка дизайн-системи. Два варіанти (`primary`, `secondary`), два розміри
 * (`md`, `lg`), стани default, hover, focus і disabled.
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  className = "",
  onClick,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const button = (
    <button
      {...rest}
      type={type}
      aria-disabled={disabled || undefined}
      aria-describedby={hasReason ? reasonId : rest["aria-describedby"]}
      onClick={handleClick}
      className={`${base} ${sizes[size]} ${disabled ? disabledStyle : variants[variant]} ${className}`.trim()}
    >
      {children}
    </button>
  );

  if (!hasReason) return button;

  return (
    <div className="inline-flex flex-col items-start gap-2">
      {button}
      <p id={reasonId} className="font-body text-body text-ink-muted">
        {disabledReason}
      </p>
    </div>
  );
}
