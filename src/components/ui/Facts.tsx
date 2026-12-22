import React from 'react';

interface FactRowProps {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Set small under the label. */
  note?: React.ReactNode;
  /** The one number the result is about. */
  figure?: boolean;
}

/** One row of the label: name left, figure right. */
export function FactRow({ label, value, note, figure }: FactRowProps): React.JSX.Element {
  return (
    <div className={figure ? 'facts-row facts-row--figure' : 'facts-row'}>
      <span>
        {label}
        {note && <span className="block text-sm font-normal">{note}</span>}
      </span>
      <span>{value}</span>
    </div>
  );
}

interface FactGroupProps {
  title: React.ReactNode;
  children: React.ReactNode;
}

/** A titled group of rows or text inside a result, under a 4px bar. */
export function FactGroup({ title, children }: FactGroupProps): React.JSX.Element {
  return (
    <div className="mt-6 border-t-4 border-ink pt-2">
      <h3 className="mb-2">{title}</h3>
      {children}
    </div>
  );
}

/** A plain bulleted group. Renders nothing when there is nothing to list. */
export function FactBullets({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}): React.JSX.Element | null {
  if (items.length === 0) {
    return null;
  }
  return (
    <FactGroup title={title}>
      <ul className="list-disc space-y-1.5 pl-5">
        {items.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </FactGroup>
  );
}
