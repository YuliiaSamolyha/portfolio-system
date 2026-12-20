"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button";

export interface NavigationItem {
  /** Текст пункту. */
  label: string;
  /** Адреса, куди веде пункт. Також ідентифікує пункт для `active`. */
  href: string;
  /** Вимкнений пункт. Лишається у фокусі (aria-disabled), клік нічого не робить. */
  disabled?: boolean;
  /** Пояснення під вимкненим пунктом, чому він недоступний. Зв'язане через aria-describedby. */
  disabledReason?: string;
}

export interface NavigationProps {
  /** Пункти меню по порядку. */
  items: NavigationItem[];
  /** `href` активного пункту (поточна сторінка). Без значення активного пункту немає. */
  active?: string;
  /** Підпис навігації для скрінрідерів. */
  label?: string;
}

const linkBase =
  "block font-head text-control rounded-control border-b-2 px-3 py-2 " +
  "focus-visible:outline-4 focus-visible:outline-ink";

const linkEnabled = "text-ink hover:bg-line";
const linkDisabled = "text-ink-muted cursor-not-allowed";

/**
 * Навігація сайту. На широкому екрані пункти стоять в ряд, на вузькому меню
 * згортається в кнопку, а відкрите показується поверх контенту й закривається
 * клавішею Escape.
 */
export function Navigation({
  items,
  active,
  label = "Головне меню",
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector("button")?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <nav ref={rootRef} aria-label={label} className="relative">
      <Button
        variant="secondary"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="desktop:hidden"
      >
        {open ? "Закрити" : "Меню"}
      </Button>
      <ul
        id={listId}
        className={`${open ? "flex" : "hidden"} absolute left-0 top-full z-10 w-max min-w-full mt-2 flex-col gap-2 border-2 border-accent bg-canvas p-4 desktop:static desktop:mt-0 desktop:w-auto desktop:flex desktop:flex-row desktop:gap-6 desktop:border-0 desktop:bg-transparent desktop:p-0`}
      >
        {items.map((item, index) => {
          const isActive = item.href === active;
          const reasonId = `${listId}-reason-${index}`;
          const hasReason = item.disabled && Boolean(item.disabledReason);
          return (
            <li key={item.href} className="flex flex-col gap-2">
              <a
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                aria-disabled={item.disabled || undefined}
                aria-describedby={hasReason ? reasonId : undefined}
                onClick={(event) => {
                  if (item.disabled) {
                    event.preventDefault();
                    return;
                  }
                  setOpen(false);
                }}
                className={`${linkBase} ${item.disabled ? linkDisabled : linkEnabled} ${isActive ? "border-ink" : "border-transparent"}`}
              >
                {item.label}
              </a>
              {hasReason && (
                <p id={reasonId} className="font-body text-body text-ink-muted">
                  {item.disabledReason}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
