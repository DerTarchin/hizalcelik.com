import { FullImage, GalleryCard, ImageCard, ImageLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="mexico" ratio="1920/1080" title="Infinite Mexico City" id="vid" autoplay silent />
      <p>
        For this piece I searched all over the world for interesting patterns viewable from a birds-eye
        perspective. Below, you can find some of my other tests of locations, but for the final piece I
        decided to go with a subsection of Mexico City.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/excap17/hizlik/03/09/hizlik-place/">
            on the class website
          </a>
          .
        </em>
      </p>
      <FullImage image="small.jpg" spaced />
      <p className="sub ta-right">Final high-resolution, full-scale render</p>
      <GalleryCard images={['inspo1.jpg', 'inspo2.jpg', 'inspo3.jpg', 'inspo4.jpg', 'inspo5.jpg']} textFirst>
        <h3>Inspiration</h3>
        <p>
          When I started this project I hadn't decided on a place yet, or even a technique. These photos are
          from the book <i>Photoviz</i>, and I liked how they turn ordinary things, like traffic or a crowded
          beach, into a pattern.
        </p>
        <p>
          One of the ideas in <a href="https://ems.andrew.cmu.edu/excap17/hizlik/02/28/hizlik-placeproposal/" target="_blank">
            my proposal
          </a> was a collage of cool-looking landforms, buildings or other repeating places and patterns from
          Google Earth, like this <ImageLink image="inspo1">collage of swimming pools</ImageLink>. That idea
          turned into this infinite city.
        </p>
      </GalleryCard>
      <ImageCard image="location.jpg">
        <h3>Picking a Source Location</h3>
        <p>
          I chose this neighborhood in Mexico City because it was geometrically compatible when duplicated,
          and there were plenty of nearby locations in Mexico City with appropriate “filler textures” that
          could help reduce the replicated/patterned look of the final composition, and allow for some
          randomness and uniqueness. I also found the octagonal shape to be quite pleasant to look at.
        </p>
      </ImageCard>
      <FullImage image="tile.jpg" spaced />
      <p className="sub ta-right">High resolution, tileable image compiled from multiple screenshots.</p>
      <ImageCard image="tiles.jpg" right>
        <h3>Creating the Tile</h3>
        <p>
          In order to create this piece, I first used photo stitching (using tools similar to AutoPano to
          stitch multiple photos together to create one large hi-res image) to create a high resolution
          rendering of the “square”. I scanned it top-down block-by-block to gather the screenshots to be
          stitched.
        </p>
      </ImageCard>
      <ImageCard image="detail.jpg">
        <h3>Expanding the City</h3>
        <p>
          Once I created the stitched image, I started duplicating it and rotating it (to break up patterning)
          manually, in an ever-expanding state. I filled gaps in with other parts of the city and blended any
          seams manually in Photoshop as best I could. Here is a close-up of the block duplicated 4 times.
        </p>
      </ImageCard>
      <ImageCard image="toggle.mp4" right>
        <h3>Removing Repeating Landmarks</h3>
        <p>
          After creating the tiled composition, I started going in and finding obviously repetitive locations
          and clearing them up to be more unique. Unfortunately I did not have time to finish this process,
          and I didn’t have the chance to change the center of each octagon (the most obvious repetition at
          this&nbsp;state), as well as other small locations. <ImageLink image="toggle">Here</ImageLink>, I
          compare the before/after of the “cleaning” I&nbsp;did.
        </p>
      </ImageCard>
      <ImageCard image="zoom.mp4">
        <h3 />
        <p>
          Lastly, after giving the entire image a overlaid texture to simulate different lighting conditions
          (from clouds/atmosphere) and scale, I animated a short video using Premiere. The zoom effect
          demonstrates the detail that you can zoom in to, while also giving the feeling of infinite zoom,
          like a fractal.
        </p>
      </ImageCard>
      <p>
        The final form of my project is a 2D image (over 35,000 pixels wide and half a Gigabyte in size).
        Preferably, I would want to present it as a printed image on a very large scale, so the audience can
        look at it from afar or walk closer to it to see detail. The <a href="#vid">video above</a> was meant
        to replace that for digital purposes. <br />
        <br /> If I were to revisit this project, I would do more locations using automation (write a computer
        script) to generate infinitely expanding versions of those areas. One such city I think would be most
        suitable for a computer-generated infinite city would be <ImageLink image="barcelona_idea">Barcelona</ImageLink>, becasue of it's simple, square building
        designs.
      </p>
      <GalleryCard
        images={[
          'mexico_idea.png',
          'nyc_idea.jpg',
          'france_idea.png',
          'la_idea.png',
          'mexico_idea2.jpg',
          'barcelona_idea.png',
        ]}
        textFirst
      >
        <h3>Alternative Locations</h3>
        <p>
          These are some other locataions I saw that could have worked for this project as well, in the form
          of some quick mockups I created. Click on each image to see where it is in the world.
        </p>
      </GalleryCard>
      <GalleryCard
        images={[
          'explorations1.jpg',
          'explorations2.jpg',
          'explorations3.jpg',
          'explorations4.jpg',
          'explorations5.jpg',
          'explorations6.jpg',
          'explorations7.jpg',
          'explorations8.jpg',
          'explorations9.jpg',
        ]}
        textFirst
      >
        <p>
          These are some cool locations I found during my searching that wouldn't work as well for this
          project, but ones that I thought were quite interesting in pattern and form.
        </p>
        <p>
          The <ImageLink image="explorations8">circle/Pac-Man shaped patterns</ImageLink> turned out to be
          farmland using <a href="https://livinghistoryfarm.org/farming-in-the-1950s/water/how-pivots-work/" target="_blank">
            center pivot irrigation systems
          </a>
          , which spin around to water a field in a circular motion. The <ImageLink image="explorations6">desert-like areas with spots</ImageLink> of baldness, like a
          pattern of synapses in the brain, are <a href="https://en.wikipedia.org/wiki/Extraction_of_petroleum" target="_blank">
            oil pumpjacks
          </a>
          .
        </p>
      </GalleryCard>
    </>
  );
}
