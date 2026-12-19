export interface StatusProps {
  /** Текст статусу. */
  children: React.ReactNode;
}

/** Статус доступності: зелений індикатор і текст. Індикатор суто декоративний. */
export function Status({ children }: StatusProps) {
  return (
    <p className="flex items-center gap-2 font-body text-status text-ink-muted">
      <span
        aria-hidden="true"
        className="size-4 shrink-0 rounded-full bg-online"
      />
      {children}
    </p>
  );
}
