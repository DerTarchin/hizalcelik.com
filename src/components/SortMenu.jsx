import { useEffect, useRef, useState } from 'react';

/** A square button that opens a small menu of ways to sort. */
export function SortMenu({ options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);
  const values = Object.keys(options);

  useEffect(() => {
    if (!open) return;
    root.current.querySelector('[aria-checked="true"]').focus({ preventScroll: true });
    const closeOutside = (event) => !root.current.contains(event.target) && setOpen(false);
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  function select(option) {
    setOpen(false);
    button.current.focus({ preventScroll: true });
    if (option !== value) onChange(option);
  }

  function onKeyDown(event) {
    if (!open) return;
    if (event.key === 'Tab') setOpen(false);
    if (event.key === 'Escape') select(value);
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const items = [...root.current.querySelectorAll('[role="menuitemradio"]')];
    items[(items.indexOf(document.activeElement) + step + items.length) % items.length].focus();
  }

  return (
    <div className="sort" ref={root} onKeyDown={onKeyDown}>
      <button
        type="button"
        ref={button}
        className="sort-btn"
        aria-label={`Sort by: ${options[value]}`}
        title={`Sort by: ${options[value]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 4v16M3 16l4 4 4-4M13 6h8M13 12h6M13 18h4" />
        </svg>
      </button>
      {open && (
        <div className="sort-menu" role="menu" aria-label="Sort by">
          {values.map((option) => (
            <button
              key={option}
              type="button"
              role="menuitemradio"
              aria-checked={option === value}
              tabIndex={-1}
              onClick={() => select(option)}
            >
              {options[option]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
