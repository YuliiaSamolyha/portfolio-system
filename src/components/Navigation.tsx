"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button";

export interface NavigationItem {
  /** Текст пункту. */
  label: string;
  /** Адреса, куди веде пункт. Також ідентифікує пункт для `active`. */
  href: string;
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
  "text-ink hover:bg-line focus-visible:outline-4 focus-visible:outline-ink";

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
        className="min-[861px]:hidden"
      >
        {open ? "Закрити" : "Меню"}
      </Button>
      <ul
        id={listId}
        className={`${open ? "flex" : "hidden"} absolute left-0 top-full z-10 w-max min-w-full mt-2 flex-col gap-2 border-2 border-accent bg-canvas p-4 min-[861px]:static min-[861px]:mt-0 min-[861px]:w-auto min-[861px]:flex min-[861px]:flex-row min-[861px]:gap-6 min-[861px]:border-0 min-[861px]:bg-transparent min-[861px]:p-0`}
      >
        {items.map((item) => {
          const isActive = item.href === active;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`${linkBase} ${isActive ? "border-ink" : "border-transparent"}`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
