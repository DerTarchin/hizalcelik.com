import { cx } from './classes';
import { CardImage, ImageGrid } from './images';

/** Text next to a cropped image. The image is on the left unless `right`. */
export function ImageCard({ image, right, align, textId, children, ...rest }) {
  const text = (
    <div className="text" id={textId}>
      {children}
    </div>
  );
  return (
    <blockquote {...rest}>
      {right && text}
      <CardImage image={image} align={align} />
      {!right && text}
    </blockquote>
  );
}

/** A gallery with text below it, or above it with `textFirst`. */
export function GalleryCard({ images, textFirst, black, small, spaced, className, textId, children, ...rest }) {
  const text = children && (
    <div className="text" id={textId}>
      {children}
    </div>
  );
  return (
    <blockquote className={cx('col', spaced && 'spaced', className)} {...rest}>
      {textFirst && text}
      <div className={cx('card-gallery', black && 'black')}>
        <ImageGrid images={images} small={small} />
      </div>
      {!textFirst && text}
    </blockquote>
  );
}

/** Just text, in a card. */
export function TextCard({ textId, children, ...rest }) {
  return (
    <blockquote {...rest}>
      <div className="text" id={textId}>
        {children}
      </div>
    </blockquote>
  );
}

/**
 * A scrollable code sample. Keep the code in a .txt file next to the page and import it
 * with "?raw". `source` is the line underneath, e.g. <>plot.pde (<a href="…">source</a>)</>.
 */
export function CodeCard({ code, source, title, subtitle, className, ...rest }) {
  const indent = '\u0020'.repeat(24);
  return (
    <blockquote className={cx('col', className)} {...rest}>
      <div className="code-window">
        <pre>
          {indent}
          <code>{`\n${code}${indent}`}</code>
          {`\n${source ? indent : ' '.repeat(20)}`}
          {source && <div className="srclink">{source}</div>}
          {source && `\n${' '.repeat(20)}`}
        </pre>
      </div>
      <div className="text">
        <h4 style={{ display: 'inline-block', marginRight: '10px' }}>{title}</h4>{' '}
        {subtitle && <em>{subtitle}</em>}
      </div>
    </blockquote>
  );
}

/**
 * A wide link to source code, a document or a file (icon="source" | "doc" | "media").
 * `right` puts the icon on the right.
 */
export function SourceLink({
  href,
  title = 'View the source code',
  icon = 'source',
  right,
  textRight,
  tall,
  download,
  children,
  ...rest
}) {
  const link = { target: '_blank', href, download };
  const iconLink = (
    <div className="card-img-static">
      <a {...link}>
        <img className={tall ? 'doc' : undefined} src={`/assets/media/${icon}.jpg`} />
      </a>
    </div>
  );
  return (
    <blockquote className="source" {...rest}>
      {!right && iconLink}
      <a {...link} className="text" style={textRight ? { textAlign: 'right' } : undefined}>
        <h3>{title}</h3>
        {children}
      </a>
      {right && iconLink}
    </blockquote>
  );
}
