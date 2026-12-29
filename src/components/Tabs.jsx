import { Children, createContext, useContext, useState } from 'react';

const TabsContext = createContext(null);

/** Tabbed content. The children are <Tab>s; the one marked `active` starts open. */
export function Tabs({ children }) {
  const tabs = Children.toArray(children);
  const [current, setCurrent] = useState(tabs.find((tab) => tab.props.active)?.props.id);
  const open = (id) => (event) => {
    event.preventDefault();
    setCurrent(id);
  };
  return (
    <TabsContext value={open}>
      <ul className="tabs-menu">
        {tabs.map(({ props: { id, title } }) => (
          <li key={id}>
            <a className={id === current ? 'active' : undefined} href={`#${id}`} onClick={open(id)}>
              {title}
            </a>
          </li>
        ))}
      </ul>
      <ul className="tabs">
        {tabs.map(({ props: { id, children: content } }) => (
          <li key={id} id={id} className={id === current ? 'active' : undefined}>
            {content}
          </li>
        ))}
      </ul>
    </TabsContext>
  );
}

/** <Tab id title active>content</Tab>, only inside <Tabs>. */
export function Tab() {
  return null;
}

/** A link in the text that switches to another tab. */
export function TabLink({ to, children }) {
  const open = useContext(TabsContext);
  return (
    <a className="tabs-link" href={`#${to}`} onClick={open(to)}>
      {children}
    </a>
  );
}
