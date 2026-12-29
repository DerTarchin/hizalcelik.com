import { useEffect, useRef, useState } from 'react';
import { cx } from './classes';

const CATEGORIES = ['Code', 'Design', 'Art', 'Video', 'Photo'];
const categoryLink = (name) => `/?c=${name.toLowerCase()}`;

/**
 * Top bar plus the full-screen side menu ("/" opens it, "s" then goes to All Works).
 * @param page        current page, to highlight its link
 * @param category    current gallery category
 * @param onCategory  handles category clicks in place (home page); otherwise they're plain links
 */
export function Navigation({ page, category, onCategory }) {
  const [open, setOpen] = useState(false);
  const searchLink = useRef(null);
  const isOpen = useRef(open);
  isOpen.current = open;

  useEffect(() => {
    function onKeyDown(event) {
      if (event.target.nodeName === 'INPUT') return;
      let handled = false;
      const opening = event.key === '/' || event.code === 'Slash';
      if (opening) {
        handled = true;
        setOpen(true);
      }
      if (opening || isOpen.current) {
        if (event.key === 'Escape') {
          handled = true;
          setOpen(false);
        }
        if (event.key === 's' || event.code === 'KeyS') searchLink.current.click();
      }
      if (handled) {
        event.stopPropagation();
        event.preventDefault();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (name) => category === name.toLowerCase();
  const onCategoryClick = (name) =>
    onCategory &&
    ((event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setOpen(false);
      if (!isActive(name)) onCategory(name.toLowerCase());
    });

  return (
    <>
      <div className="nav" id="nav">
        <a className="name" id="home" href={page === 'about' ? '/' : '/about'}>
          Hızal Çelik
        </a>
        <ul>
          {CATEGORIES.map((name) => (
            <NavItem key={name} name={name} active={isActive(name)}>
              <a data-letters={name} href={categoryLink(name)} onClick={onCategoryClick(name)}>
                {name}
              </a>
            </NavItem>
          ))}
          <li id="nav-more" className={cx(page === 'search' && 'active')}>
            <a data-letters="All Works" href="/search">
              All Works
            </a>
          </li>
        </ul>
        <div id="nav-mobile" onClick={() => setOpen(true)}>
          <svg viewBox="0 0 12 12" version="1.1" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="1" x2="12" y2="1" />
            <line x1="0" y1="6" x2="12" y2="6" />
            <line x1="0" y1="11" x2="12" y2="11" />
          </svg>
        </div>
      </div>

      <section id="sidenav" className={cx('sidenav', open && 'vis')} onClick={() => setOpen(false)}>
        <ul>
          <li id="sidenav-search" className={cx(page === 'search' && 'active')}>
            <a className="direct" href="/search" ref={searchLink}>
              All Works
            </a>
          </li>
          <li id="sidenav-about" className={cx(page === 'about' && 'active')}>
            <a className="direct" href="/about">
              About Me
            </a>
          </li>
          <li className="divider" />
          {CATEGORIES.map((name) => (
            <li key={name} id={`sidenav-${name.toLowerCase()}`} className={cx(isActive(name) && 'active')}>
              <a href={categoryLink(name)} onClick={onCategoryClick(name)}>
                {name}
              </a>
            </li>
          ))}
          <CloseButton />
        </ul>
      </section>
    </>
  );
}

/** The items sit on one line of text, so the spaces between them are part of the layout. */
function NavItem({ name, active, children }) {
  return (
    <>
      <li id={`nav-${name.toLowerCase()}`} className={cx(active && 'active')}>
        {children}
      </li> </>
  );
}

export function CloseButton({ onClick }) {
  return (
    <div className="close-container">
      <div className="nav-btn close" onClick={onClick}>
        <svg viewBox="0 0 12 12" version="1.1" xmlns="http://www.w3.org/2000/svg">
          <line x1="1" y1="11" x2="11" y2="1" />
          <line x1="1" y1="1" x2="11" y2="11" />
        </svg>
      </div>
    </div>
  );
}
