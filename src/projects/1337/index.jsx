import { Caption, FullImage, GalleryCard, ImageCard, ImageLink, Note, SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This latest iteration of my <a href="/search?k=powerpoint" target="_blank">
          PowerPoint artworks
        </a> is an interactive, sci-fi game about the dangers of cybersecurity. You are playing as a hacker in the
        future, and you've hacked into the city's main control system. In the future, when everything is
        connected to the internet, this gives you the ability to wreak havoc on everything from changing
        traffic patterns to displaying crude images on digital ad boards. Feel free to read my <a target="_blank" href="/assets/media/indie/1337/1337_statement.pdf">
          artist's statement
        </a> for a more in-depth look at the conceptual nature of this project.
      </p>
      <Video name="documentation" ratio="1920/1200" title="1337 Documentation (PowerPoint Game)" autoplay spaced />
      <Note>
        I was inspired to recreate <a
          target="_blank"
          href="https://starwars.fandom.com/nl/wiki/Coruscant_Underworld?file=Coruscant_Underground.jpg"
        >
          this image
        </a> in one of my personal favorites for an artistic medium, PowerPoint, but change it to become an
        interactive sci-fi game.
      </Note>
      <SourceLink
        href="/assets/media/indie/1337/1337_statement.pdf"
        title="View My Artist Statement"
        icon="doc"
        tall
      />
      <ImageCard image="3k_shapes.jpg" right>
        <h3>3,000 Shapes</h3>
        <p>
          This artwork is made solely using default shapes, formatting and effects available in Microsoft
          Office PowerPoint. <ImageLink image="screenshot">The 3,000 shapes</ImageLink> are simply ellipses,
          lines, rectangles and custom freeform polygons.
        </p>
      </ImageCard>
      <GalleryCard images={['elements_1.png', 'elements_2.png', 'elements_3.png', 'elements_4.png']} black>
        <h3>Layered Design</h3>
        <p>
          In order for PowerPoint not to crash or lag from the number of drawn shapes, I separated the
          buildings into <ImageLink image="elements_1">layers</ImageLink>. Each layer was saved as a PNG and
          was placed in a new, fresh slide.
        </p>
        <p>
          By using this layered image method, instead of animating the thousands of shapes, the final slide
          only contained a few images (the layers).
        </p>
      </GalleryCard>
      <GalleryCard
        images={[
          'coruscant_underworld_1.jpg',
          'coruscant_underworld_2.jpg',
          'coruscant_underworld_3.jpg',
          'coruscant_underworld_4.jpg',
          'coruscant_underworld_5.jpg',
          'coruscant_underworld_6.jpg',
          'coruscant_underworld_7.jpg',
          'coruscant_underworld_8.jpg',
          'coruscant_underworld_9.jpg',
          'coruscant_underworld_10.jpg',
          'coruscant_underworld_11.JPG',
        ]}
        textFirst
      >
        <h3>Inspiration</h3>
        <p>
          Artworks of the underworld of the city-planet of Coruscant (from the Star Wars franchise) has been a
          constant source of inspiration and awe throughout my life, and I used it as the basis of my "future
          vision" for this game.
        </p>
      </GalleryCard>
      <FullImage images={['blue.png', 'color.png']} spaced double />
      <Caption>A comparison between color and monotone views to highlight the shapes created.</Caption>
    </>
  );
}
