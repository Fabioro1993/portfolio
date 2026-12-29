interface Props {
  items: string[];
  /** Muestra solo los primeros y resume el resto como "+n". */
  max?: number;
}

export function TechChips({ items, max = items.length }: Props) {
  const hidden = items.length - max;

  return (
    <ul className="flex flex-wrap gap-1.5 font-mono text-xs text-foreground-muted">
      {items.slice(0, max).map((item) => (
        <li key={item} className="rounded-md bg-surface-muted px-2 py-1">
          {item}
        </li>
      ))}
      {hidden > 0 && <li className="px-1 py-1">+{hidden}</li>}
    </ul>
  );
}
