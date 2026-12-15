import { useState, type ReactNode } from 'react';
import { isEnglish } from '@/content/restaurant';

export default function MobileDetails({ id, context, children }: { id: string; context: string; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const more = isEnglish ? "Read more…" : "Leggi di più…";
  const less = isEnglish ? "Read less" : "Leggi meno";

  return (
    <>
      <div id={id} className="mobile-details" data-expanded={expanded}>
        <div className="mobile-details-inner">
          {children}
        </div>
      </div>
      <button
        type="button"
        className="text-link mobile-details-toggle"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={event => {
          const copy = event.currentTarget.parentElement;
          if (expanded && copy && copy.getBoundingClientRect().top < 0) {
            copy.scrollIntoView({ block: 'start' });
          }
          setExpanded(!expanded);
        }}
      >
        {expanded ? less : more}<span className="visually-hidden"> {context}</span>
      </button>
    </>
  );
}
