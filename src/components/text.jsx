import { cx } from './classes';

/** Small text that belongs to the image, video or demo right above it. On the right unless `align="left"`. */
export function Caption({ align = 'right', muted, className, children, ...rest }) {
  return (
    <p className={cx('sub caption', align === 'left' && 'caption-left', muted && 'muted', className)} {...rest}>
      {children}
    </p>
  );
}

/** Small label next to a heading, such as "Unfinished". */
export function Label({ children }) {
  return <span className="project-label">{children}</span>;
}

/** Small text that goes with the page rather than an image: credits, links to documentation. `muted` is darker. */
export function Note({ muted, className, children, ...rest }) {
  return (
    <p className={cx('sub', muted && 'muted', className)} {...rest}>
      {children}
    </p>
  );
}
