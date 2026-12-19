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
    <div className="flex flex-col items-center gap-4 min-[1201px]:flex-row min-[1201px]:items-start min-[1201px]:gap-[4.5rem]">
      <WriteButton className="w-full min-[1201px]:w-auto" />
      <Button
        variant="secondary"
        className="w-full min-[1201px]:w-auto"
        onClick={goTo("#cases")}
      >
        Дивитись кейси
      </Button>
    </div>
  );
}
