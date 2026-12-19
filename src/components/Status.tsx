export interface StatusProps {
  /** Текст статусу. */
  children: React.ReactNode;
}

/**
 * Статус доступності: зелений індикатор і текст. Індикатор стоїть по
 * вертикальній середині першого рядка (висота рядка 36, індикатор 12, відступ
 * зверху 12) і лишається там, навіть коли текст переноситься. Він суто декоративний.
 */
export function Status({ children }: StatusProps) {
  return (
    <p className="flex items-start gap-2 font-body text-status text-ink-muted">
      <span
        aria-hidden="true"
        className="mt-3 size-3 shrink-0 rounded-full bg-online"
      />
      {children}
    </p>
  );
}
