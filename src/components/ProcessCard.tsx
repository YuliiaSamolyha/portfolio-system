export interface ProcessCardProps {
  /** Назва кроку, наприклад «01 · Дослідження». */
  title: string;
  /** Короткий опис кроку. */
  description: string;
}

/**
 * Картка кроку процесу: лише текст, без картинки й без посилання.
 * Лінії `line` зверху й знизу, рамки навколо немає.
 */
export function ProcessCard({ title, description }: ProcessCardProps) {
  return (
    <article className="flex flex-col gap-4 bg-surface rounded-card border-y-2 border-line pt-2 pb-[3.5rem] pl-2 pr-2">
      <h3 className="font-head text-heading text-ink">{title}</h3>
      <p className="font-body text-body text-ink-muted">{description}</p>
    </article>
  );
}
