export interface SectionCaptionProps {
  /** Номер секції, наприклад «01». */
  number: string;
  /** Назва секції. */
  title: string;
}

/** Підпис секції: «[ 01 ] Головна сторінка». Дужки є частиною тексту. */
export function SectionCaption({ number, title }: SectionCaptionProps) {
  return (
    <p className="font-head text-caption text-ink">
      [ {number} ] {title}
    </p>
  );
}
