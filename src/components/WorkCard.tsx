"use client";

import Image from "next/image";
import { useId } from "react";
import type { AnchorHTMLAttributes, MouseEvent } from "react";
import type { StaticImageData } from "next/image";

export type WorkKind = "team" | "solo";

const kindLabels: Record<WorkKind, string> = {
  team: "Командна робота",
  solo: "Індивідуальна робота",
};

export interface WorkCardProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  /** Обкладинка роботи. Імпортується з `src/assets/`, показується в пропорції `aspect-cover`. */
  cover: StaticImageData;
  /** Опис обкладинки для скринрідерів. Порожній рядок, якщо картинка суто декоративна. */
  coverAlt?: string;
  /** Тип роботи: командна чи індивідуальна. Без значення позначки немає. */
  kind?: WorkKind;
  /** Назва роботи. */
  title: string;
  /** Коротке значення проєкту: що це за продукт. */
  description: string;
  /** Куди веде картка. */
  href: string;
  /** Вимкнена картка. Лишається у фокусі (aria-disabled), клік нічого не робить. */
  disabled?: boolean;
  /** Пояснення в картці, чому вона недоступна. Зв'язане через aria-describedby. */
  disabledReason?: string;
}

/**
 * Картка роботи: обкладинка, тип роботи, назва, значення проєкту.
 * Уся картка є посиланням.
 * Стани: default, hover (заливка `line`), focus (контур `ink`, Tab), disabled.
 */
export function WorkCard({
  cover,
  coverAlt = "",
  kind,
  title,
  description,
  href,
  disabled = false,
  disabledReason,
  className = "",
  onClick,
  ...rest
}: WorkCardProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <a
      {...rest}
      href={href}
      aria-disabled={disabled || undefined}
      aria-describedby={hasReason ? reasonId : rest["aria-describedby"]}
      onClick={handleClick}
      className={
        "flex h-full flex-col gap-4 bg-surface rounded-card border-y-2 border-line pb-8 " +
        "focus-visible:outline-4 focus-visible:outline-ink " +
        (disabled ? "cursor-not-allowed " : "hover:bg-line ") +
        className
      }
    >
      <Image
        src={cover}
        alt={coverAlt}
        className="w-full aspect-cover object-cover rounded-card"
      />
      <div className="flex flex-col gap-2 pl-2 pr-2">
        {kind && (
          <p className="font-head text-caption text-ink-muted">{kindLabels[kind]}</p>
        )}
        <h3
          className={`font-head text-heading ${disabled ? "text-ink-muted" : "text-ink"}`}
        >
          {title}
        </h3>
        <p className="font-body text-body text-ink-muted">{description}</p>
        {hasReason && (
          <p id={reasonId} className="font-body text-body text-ink">
            {disabledReason}
          </p>
        )}
      </div>
    </a>
  );
}
