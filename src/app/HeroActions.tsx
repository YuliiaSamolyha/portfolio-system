"use client";

import { Button } from "@/components/Button";

const goTo = (hash: string) => () => {
  window.location.hash = hash;
};

/** «Написати» у шапці. Сторінки контактів ще немає, тому веде якорем на #contacts. */
export function WriteButton() {
  return <Button onClick={goTo("#contacts")}>Написати</Button>;
}

/** Кнопки героя. Ведуть якорями на секції (#contacts, #cases), щоб не було 404. */
export function HeroActions() {
  return (
    <div className="flex flex-wrap gap-4 min-[861px]:gap-[4.5rem]">
      <WriteButton />
      <Button variant="secondary" onClick={goTo("#cases")}>
        Дивитись кейси
      </Button>
    </div>
  );
}
