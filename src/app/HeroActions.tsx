"use client";

import { Button } from "@/components/Button";

const goTo = (hash: string) => () => {
  window.location.hash = hash;
};

/** «Написати» у шапці. Сторінки контактів ще немає, тому веде якорем на #contacts. */
export function WriteButton({ className }: { className?: string }) {
  return (
    <Button className={className} onClick={goTo("#contacts")}>
      Написати
    </Button>
  );
}

/** Кнопки героя. Ведуть якорями на секції (#contacts, #cases), щоб не було 404. */
export function HeroActions() {
  return (
    <div className="flex flex-col items-center gap-4 wide:flex-row wide:items-start wide:gap-actions">
      <WriteButton className="w-full wide:w-auto" />
      <Button
        variant="secondary"
        className="w-full wide:w-auto"
        onClick={goTo("#cases")}
      >
        Дивитись кейси
      </Button>
    </div>
  );
}
