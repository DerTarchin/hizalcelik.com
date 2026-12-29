import { Fragment } from 'react';
import { searchLink } from '@/lib/project-meta';

/**
 * Small text format for strings in directory.json:
 *   [label](https://…)   a link, opened in a new tab
 *   [label](?query)      a link to the search page
 *   *text*               italics
 */
export function RichText({ text }) {
  const parts = text.split(/(\[[^\]]*\]\((?:[^()]|\([^()]*\))*\)|\*[^*]+\*)/);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]*)\]\((.*)\)$/);
    if (link) return <InlineLink key={i} label={link[1]} to={link[2]} />;
    if (/^\*.+\*$/.test(part)) return <i key={i}>{part.slice(1, -1)}</i>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function InlineLink({ label, to }) {
  if (to.startsWith('?')) return <a href={searchLink(to.slice(1))}>{label}</a>;
  return (
    <a target="_blank" href={to}>
      {label}
    </a>
  );
}

/** A list of labels that each search for themselves; "Fall 2016" searches for 2016. */
export function SearchLinks({ labels }) {
  return labels.map((label, i) => (
    <Fragment key={i}>
      {i > 0 && ', '}
      {label.startsWith('[') ? (
        <RichText text={label} />
      ) : (
        <a href={searchLink(label.match(/(?:^|\s)(\d{4})$/)?.[1] ?? label.toLowerCase())}>{label}</a>
      )}
    </Fragment>
  ));
}
