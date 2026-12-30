import { FullImage, GalleryCard, ImageCard, ImageLink } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage image="survival.jpg" />
      <p>
        I was hired by Biopticon to redesign their existing desktop application, which researchers use to
        measure, image and track tumors over the course of a study. The software could already do a lot, but
        the interface was crowded, dated and difficult to navigate. My job was to rethink how it looks and feels,
        while keeping all of that functionality.
      </p>
      <p>
        Rather than just redesigning each page, I created an entire design language: a theme, a new navigation,
        and a library of dynamic, reusable components that every page is built from. The goal was for their
        developers to be able to create brand new pages that match the rest of the app, without needing me.
      </p>
      <h2 className="spaced">Before and After</h2>
      <p className="sub muted" style={{ marginTop: '5px' }}>
        The original interface is on the left, and my redesign is on the right.
      </p>
      <FullImage images={['before_data.jpg', 'data.jpg']} double even />
      <p className="sub ta-right">
        Data collection, with the exact same measurements.
      </p>
      <FullImage images={['before_metrics.jpg', 'metrics.jpg']} double even spaced />
      <p className="sub ta-right">Tumor metrics.</p>
      <FullImage images={['before_plots.jpg', 'plots.jpg']} double even spaced />
      <p className="sub ta-right">Plots, with the plotting options grouped together.</p>
      <ImageCard image="sidebar.jpg" right>
        <h3>Design Process</h3>
        <p>
          I started with the navigation, since everything else depends on it. The original had two columns of
          icons, a menu bar and tabs, all competing for attention. I mocked up three different versions
          (<ImageLink image="nav1">1</ImageLink>, <ImageLink image="nav2">2</ImageLink>, <ImageLink image="nav3">3</ImageLink>)
          and we went with a single expandable sidebar, with enough spacing to be used on a touch screen.
        </p>
        <p>
          From there, the rest is simple: lots of white space, one main color, and large, legible text. Color is
          only used when it means something. Teal is for anything active or clickable, yellow is for unsaved
          changes or missing information, and orange is for anything that needs your attention.
        </p>
      </ImageCard>
      <GalleryCard images={['selector.jpg', 'tables.jpg', 'options.jpg', 'elements.jpg', 'nav1.jpg', 'nav2.jpg', 'nav3.jpg']}>
        <h3>Component Library</h3>
        <p>
          Tables, dropdowns, toggles, date pickers, toolbars, charts, and more! Each component was designed once,
          with all of its different states, and then reused everywhere. A page's toolbar, for example, is
          completely modular. It can be filled with any combination of options and device buttons that page needs,
          and it will always look like it belongs.
        </p>
      </GalleryCard>
      <ImageCard image="picker.jpg">
        <h3>Designed for the Lab</h3>
        <p>
          A study can have a lot of animals, and each one needs to be scanned, weighed and dosed on a schedule. I
          designed an animal picker that shows what's left to do at a glance, with an icon for each missing task
          and a checkmark when everything is done. It's also designed to be controlled with
          just the arrow keys.
        </p>
        <p>
          The app also communicates with physical devices, like a scanner, balance and calipers. Their status is
          always visible at the top of the window, and the buttons to use them are right next to the data they
          collect.
        </p>
      </ImageCard>
      <FullImage image="imaging.jpg" spaced />
      <p className="sub ta-right">
        3D scans of a tumor, which can be browsed or played back as an animation.
      </p>
      <ImageCard image="parameters.jpg" right>
        <h3>Challenges</h3>
        <p>
          Honestly, the hardest part for me was .NET itself. I'm used to building webapps, where I can make just
          about anything I imagine with some HTML and CSS. Desktop development in .NET has its own rules and
          limitations, and things I'd normally consider simple suddenly weren't.
        </p>
        <p>
          Many of the built-in controls didn't look or behave the way I needed, so I ended up overriding their
          styles or building my own, like a dropdown that lets you select multiple items. It definitely took me out
          of my comfort zone!
        </p>
      </ImageCard>
      <GalleryCard
        images={[
          'group.jpg',
          'animals.jpg',
          'tgi.jpg',
          'anova.jpg',
          'schedule.jpg',
          'grouping.jpg',
          'observations.jpg',
        ]}
      >
        <h3>Showcase</h3>
      </GalleryCard>
      <p>
        By the end, I had designed and built over two dozen pages with working example data, along with
        documentation describing how each component works and behaves, so their developers could take it from
        there.
      </p>
      <GalleryCard
        images={[
          'scanner_stand.jpg',
          'scanner_front.jpg',
          'scanner_down.jpg',
          'scanner_straight.jpg',
          'scanner.jpg',
          'scanner_handheld.jpg',
          'scanner_lift.jpg',
          'scanner_lab.jpg',
        ]}
      >
        <h3>Product Photography</h3>
        <p>
          I was also hired in 2015 and 2016 to do some product photography of their patented 3D imaging device.
        </p>
      </GalleryCard>
    </>
  );
}
