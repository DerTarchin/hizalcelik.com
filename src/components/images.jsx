import { useLayoutEffect, useRef, useState } from 'react';
import { animateCardImage, fitCardImage } from '@/lib/card-image';
import { canHover } from '@/lib/environment';
import { openLightbox } from '@/lib/lightbox';
import { cx } from './classes';
import { useImages, useIsOverlay, useProjectId } from './ProjectContext';

/** One zoomable image: a tiny blurred placeholder that sharpens once it's on screen. */
function Thumbnail({ image, isFull, hidden, style }) {
  const sources = isFull
    ? { 'data-src': image.full }
    : image.isGif
      ? { 'data-src': image.full }
      : { 'data-src-s': image.medium, 'data-src': `${image.medium}|${image.large}` };
  return (
    <a href={image.full} data-size={image.size} id={image.id} style={style}>
      <img
        className={cx('b-lazy', isFull && 'img-single')}
        {...sources}
        src={isFull ? image.medium : image.tiny}
        alt={image.title ?? ''}
        data-caption={image.cap ?? ''}
        style={{
          // The shape of the sharp image, so nothing moves when it replaces the placeholder.
          aspectRatio: isFull ? (image.fullShape ?? image.shape) : image.shape,
          visibility: hidden ? 'hidden' : undefined,
        }}
      />
    </a>
  );
}

/** Index of the clicked thumbnail within its group, or -1. */
const clickedIndex = (event) =>
  [...event.currentTarget.children].indexOf(event.target.closest('a'));

/** Shares a row's width by shape, so images of different shapes end up the same height. */
function evenStyle(image) {
  const [width, height] = image.size.split('x').map(Number);
  return { flex: `${width / height} 1 0`, minWidth: 0 };
}

/** A set of images that open together in the lightbox. The other components build on this. */
export function ImageGroup({ images, isFull, even, className, ...rest }) {
  const resolved = useImages(images);
  function onClick(event) {
    event.preventDefault();
    const index = clickedIndex(event);
    if (index >= 0) openLightbox(event.currentTarget, index);
  }
  return (
    <div className={cx('ps-img', className)} onClick={onClick} {...rest}>
      {resolved.map((image, i) => (
        <Thumbnail key={i} image={image} isFull={isFull} style={even ? evenStyle(image) : undefined} />
      ))}
    </div>
  );
}

/**
 * Full-width image. With `double`, two side by side: `gap` puts 5px between them, and `even`
 * gives them the same height when their shapes differ.
 */
export function FullImage({ image, images = [image], spaced, double, gap, even, className, ...rest }) {
  return (
    <ImageGroup
      images={images}
      isFull
      even={even}
      className={cx('full', spaced && 'spaced', double && 'img-double', gap && 'with-gap', className)}
      {...rest}
    />
  );
}

/** Rows of thumbnails. */
export function ImageGrid({ images, spaced, small, className, ...rest }) {
  return (
    <ImageGroup
      images={images}
      className={cx('img-grid', small && 'img-small', spaced && 'spaced', className)}
      {...rest}
    />
  );
}

/** The cropped image in an ImageCard: fills its box, and zooms out to show itself whole on hover. */
export function CardImage({ image, align }) {
  const box = useRef(null);
  // How the image fills the box depends on the box's size, so it stays hidden until measured.
  const [measured, setMeasured] = useState(false);
  const images = useImages(image);

  useLayoutEffect(() => {
    box.current.querySelectorAll('img').forEach(fitCardImage);
    setMeasured(true);
  }, []);

  const firstImage = () => box.current.querySelector('img');

  function onHover(zoom) {
    if (!canHover()) return;
    setTimeout(() => {
      // "freeze" is set while the lightbox is open
      if (!box.current || box.current.classList.contains('freeze')) return;
      firstImage().classList.toggle('zoom-out', zoom === 'out');
      animateCardImage(zoom, firstImage());
    }, 5);
  }

  function onClick(event) {
    event.preventDefault();
    const gallery = event.currentTarget;
    const index = clickedIndex(event);
    if (index >= 0) {
      const img = firstImage();
      if (img.classList.contains('zoom-out')) {
        openLightbox(gallery, index);
      } else {
        img.classList.add('zoom-out');
        animateCardImage('out', img);
        setTimeout(() => openLightbox(gallery, index), 150);
      }
    }
    gallery.classList.add('freeze');
  }

  return (
    <div
      ref={box}
      className={cx('card-img', 'ps-img', align)}
      onClick={onClick}
      onMouseEnter={() => onHover('out')}
      onMouseLeave={() => onHover('in')}
    >
      {images.map((item, i) => (
        <Thumbnail key={i} image={item} hidden={!measured} />
      ))}
    </div>
  );
}

/** Text that opens one of the page's images. `image` is the filename without its extension. */
export function ImageLink({ image, children }) {
  function onClick(event) {
    event.preventDefault();
    document
      .getElementById(image)
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
  }
  return (
    <a className="ps-trigger" data-target={image} onClick={onClick}>
      {children}
    </a>
  );
}

/** A grid of thumbnails that link somewhere else instead of opening the lightbox. */
export function LinkedImages({ items }) {
  const base = `/assets/media/indie/${useProjectId()}`;
  return (
    <div className="img-grid">
      {!useIsOverlay() && <style>{'.img-grid a:hover { opacity: .5; cursor: pointer!important; }'}</style>}
      {items.map(({ href, image }) => (
        <a key={href} target="_blank" href={href}>
          <img className="b-lazy" data-src={`${base}/full/${image}`} src={`${base}/thumb-xs/${image}`} />
        </a>
      ))}
    </div>
  );
}
