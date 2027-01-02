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

const LINES_PER_BLOCK = 40;

function CodeBlock({ lines }) {
  const text = lines.join('\n') + '\n';
  // A skippable block cuts off what sticks out, and very long words can stick out on phones.
  const canSkip = !/\S{50}/.test(text);
  return (
    <span className={canSkip ? 'skippable' : undefined} style={{ containIntrinsicHeight: `auto ${lines.length}lh` }}>
      {text}
    </span>
  );
}

/** Laying out thousands of lines at once would freeze the page, so long code is cut into blocks. */
function Code({ text }) {
  const lines = text.split('\n');
  if (lines.length <= LINES_PER_BLOCK * 2) return <code>{text}</code>;
  // The line breaks around <code> already make the blank first and last lines.
  lines.shift();
  lines.pop();
  const blocks = [];
  for (let i = 0; i < lines.length; i += LINES_PER_BLOCK) blocks.push(lines.slice(i, i + LINES_PER_BLOCK));
  return (
    <code className="long">
      {blocks.map((block, i) => (
        <CodeBlock key={i} lines={block} />
      ))}
    </code>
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
          <Code text={`\n${code}${indent}`} />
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
  const link = { target: download ? undefined : '_blank', href, download };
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

/** Several SourceLinks in a row, close together. */
export function SourceLinks({ children, className, ...rest }) {
  return (
    <div className={cx('source-links', className)} {...rest}>
      {children}
    </div>
  );
}
