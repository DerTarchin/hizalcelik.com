import { useEffect, useRef, useState } from 'react';

const MAX_ITEMS = 10;
const byLength = (a, b) => (a.length !== b.length ? a.length - b.length : a < b ? -1 : 1);
const escapeRegExp = (text) => text.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&');

/** Text input with a dropdown of the shortest matching suggestions. */
export function Autocomplete({ value, onChange, suggestions, inputRef, ...inputProps }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(-1);
  const list = useRef(null);

  const query = value.trim();
  const pattern = new RegExp(escapeRegExp(query), 'i');
  const items = open
    ? suggestions.filter((item) => pattern.test(item)).sort(byLength).slice(0, MAX_ITEMS)
    : [];
  const isOpen = items.length > 0;

  useEffect(() => {
    const item = list.current.children[index];
    if (item) list.current.scrollTop = item.offsetTop - list.current.clientHeight + item.clientHeight;
  }, [index]);

  function close() {
    setOpen(false);
    setIndex(-1);
  }

  function select(item) {
    onChange(item);
    close();
  }

  function onKeyDown(event) {
    if (!isOpen) return;
    const last = items.length - 1;
    if (event.key === 'Enter' && index >= 0) select(items[index]);
    else if (event.key === 'ArrowDown') setIndex(index < last ? index + 1 : 0);
    else if (event.key === 'ArrowUp') setIndex(index > 0 ? index - 1 : last);
    else {
      if (event.key === 'Escape') close();
      return;
    }
    event.preventDefault();
  }

  const status =
    index >= 0
      ? `${items[index]}, list item ${index + 1} of ${items.length}`
      : isOpen
        ? `${items.length} results found`
        : 'Type 1 or more characters for results.';

  return (
    <div className="awesomplete">
      <input
        {...inputProps}
        ref={inputRef}
        value={value}
        autoComplete="off"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls="suggestions"
        aria-activedescendant={index >= 0 ? `suggestion-${index}` : undefined}
        onChange={(event) => {
          onChange(event.target.value);
          setOpen(event.target.value.length > 0);
          setIndex(-1);
        }}
        onKeyDown={onKeyDown}
        onBlur={close}
      />
      <ul hidden={!isOpen} role="listbox" id="suggestions" ref={list}>
        {items.map((item, i) => (
          <li
            key={item}
            id={`suggestion-${i}`}
            role="option"
            aria-selected={i === index}
            onMouseDown={(event) => {
              if (event.button !== 0) return;
              event.preventDefault(); // keep the focus in the input
              select(item);
            }}
          >
            <Highlighted text={item} query={query} />
          </li>
        ))}
      </ul>
      <span className="visually-hidden" role="status" aria-live="assertive" aria-atomic="true">
        {status}
      </span>
    </div>
  );
}

function Highlighted({ text, query }) {
  if (!query) return text;
  return text
    .split(new RegExp(`(${escapeRegExp(query)})`, 'gi'))
    .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}
