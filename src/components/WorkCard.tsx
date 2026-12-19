import Image from "next/image";
import type { AnchorHTMLAttributes } from "react";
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
}

/**
 * Картка роботи: обкладинка, тип роботи, назва, значення проєкту.
 * Уся картка є посиланням.
 * Стани: default, hover (заливка `line`), focus (контур `ink`, Tab).
 */
export function WorkCard({
  cover,
  coverAlt = "",
  kind,
  title,
  description,
  href,
  className = "",
  ...rest
}: WorkCardProps) {
  return (
    <a
      {...rest}
      href={href}
      className={
        "flex h-full flex-col gap-4 bg-surface rounded-card border-y-2 border-line pb-8 " +
        "hover:bg-line focus-visible:outline-4 focus-visible:outline-ink " +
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
        <h3 className="font-head text-heading text-ink">{title}</h3>
        <p className="font-body text-body text-ink-muted">{description}</p>
      </div>
    </a>
  );
}
