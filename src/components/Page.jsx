import { cx } from './classes';
import { CloseButton, Navigation } from './Navigation';

/**
 * The frame around every page except the gallery. When a page is opened on top of the
 * gallery it gets `overlay` ({ id, className, onClose }) and a close button instead of
 * the navigation, which is already there.
 */
export function Page({ name, className, overlay, children }) {
  return (
    <>
      {!overlay && <Navigation page={name} />}
      <section
        id={overlay?.id}
        className={cx('fullpage', overlay ? overlay.className : 'vis', className)}
      >
        <div className="fullpage-content">
          {children}
          {overlay && <CloseButton onClick={overlay.onClose} />}
        </div>
      </section>
    </>
  );
}
