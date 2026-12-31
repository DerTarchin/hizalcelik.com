import { useLayoutEffect, useRef, useState } from 'react';
import { animateCardImage, fitCardImage, isZooming } from '@/lib/card-image';
import { canHover } from '@/lib/environment';
import { justify } from '@/lib/justify';
import { openLightbox } from '@/lib/lightbox';
import { cx } from './classes';
import { useImages, useIsOverlay, useProjectId } from './ProjectContext';

/** Images in a grid come in many sizes, so lazy.js picks the file by the height it's shown at. */
const gridSources = (image) => ({ 'data-src-200': image.medium, 'data-src-400': image.large, 'data-src': image.full });

/** Width / height of an image's file. */
function ratioOf(image) {
  const [width, height] = (image.fullShape ?? image.shape).split('/').map(Number);
  return width / height;
}

/**
 * One zoomable image: a tiny blurred placeholder that sharpens once it's on screen.
 * An .mp4 plays like a GIF: silent, looping and without controls.
 */
function Thumbnail({ image, isFull, inGrid, hidden, style }) {
  const sources = isFull || image.isGif
    ? { 'data-src': image.full }
    : inGrid
      ? gridSources(image)
      : { 'data-src-s': image.medium, 'data-src': `${image.medium}|${image.large}` };
  const shared = {
    className: cx('b-lazy', isFull && 'img-single'),
    'data-caption': image.cap ?? '',
    style: {
      // The shape of the sharp image, so nothing moves when it replaces the placeholder.
      aspectRatio: isFull ? (image.fullShape ?? image.shape) : image.shape,
      visibility: hidden ? 'hidden' : undefined,
    },
  };
  return (
    <a href={image.full} data-size={image.size} id={image.id} style={style}>
      {image.isVideo ? (
        <video
          {...shared}
          data-src={image.full}
          data-picture={image.medium}
          poster={isFull ? image.medium : image.tiny}
          role="img"
          aria-label={image.title ?? ''}
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          disableRemotePlayback
        />
      ) : (
        <img {...shared} {...sources} src={isFull ? image.medium : image.tiny} alt={image.title ?? ''} />
      )}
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
export function ImageGroup({ images, isFull, even, grid, className, ...rest }) {
  const resolved = useImages(images);
  const styles = grid ? justify(resolved.map(ratioOf), grid === 'small') : even ? resolved.map(evenStyle) : [];
  function onClick(event) {
    event.preventDefault();
    const index = clickedIndex(event);
    if (index >= 0) openLightbox(event.currentTarget, index);
  }
  return (
    <div className={cx('ps-img', className)} onClick={onClick} {...rest}>
      {resolved.map((image, i) => (
        <Thumbnail key={i} image={image} isFull={isFull} inGrid={Boolean(grid)} style={styles[i]} />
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

/** Rows of images that fill the width, each row as high as its images allow. */
export function ImageGrid({ images, spaced, small, className, ...rest }) {
  return (
    <ImageGroup
      images={images}
      grid={small ? 'small' : 'normal'}
      className={cx('img-grid', spaced && 'spaced', className)}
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
    const fit = () => box.current?.querySelectorAll('img, video').forEach((img) => isZooming(img) || fitCardImage(img));
    fit();
    setMeasured(true);
    const observer = new ResizeObserver(fit);
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const firstImage = () => box.current.querySelector('img, video');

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

/** A grid of images that link somewhere else instead of opening the lightbox. */
export function LinkedImages({ items }) {
  const images = useImages(items.map(({ image }) => image));
  const styles = justify(images.map(ratioOf));
  return (
    <div className="img-grid">
      {!useIsOverlay() && <style>{'.img-grid a:hover { opacity: .5; cursor: pointer!important; }'}</style>}
      {items.map(({ href }, i) => (
        <a key={href} target="_blank" href={href} style={styles[i]}>
          <img className="b-lazy" {...gridSources(images[i])} src={images[i].tiny} alt={images[i].title ?? ''} />
        </a>
      ))}
    </div>
  );
}
