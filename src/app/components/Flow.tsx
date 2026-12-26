export interface FlowStep {
  label?: string;
  text: string;
  /** Un chiffre clé, affiché en grand. */
  value?: string;
}

const columns: Record<number, string> = { 4: 'md:grid-cols-4', 5: 'md:grid-cols-5' };

/** Une ligne de flux : verticale sur téléphone, horizontale à partir de la tablette. */
export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className={`grid ${columns[steps.length]}`}>
      {steps.map(({ label, text, value }) => (
        <li
          key={text}
          className="relative pb-6 pl-8 before:absolute before:left-[5px] before:top-3 before:h-full before:w-0.5 before:bg-primary/40 after:absolute after:left-0 after:top-1.5 after:size-3 after:rounded-full after:border-2 after:border-primary after:bg-card last:pb-0 last:before:hidden last:after:bg-primary md:pb-0 md:pl-0 md:pr-6 md:pt-8 md:before:left-2 md:before:top-[5px] md:before:h-0.5 md:before:w-full md:after:top-0 md:last:pr-0"
        >
          {label && <span className="mb-1 block text-sm font-medium text-primary">{label}</span>}
          {value && <strong className="mb-1 block text-4xl font-medium tracking-tight text-primary">{value}</strong>}
          <span className={label ? 'block leading-relaxed text-muted-foreground' : 'block leading-snug'}>{text}</span>
        </li>
      ))}
    </ol>
  );
}
