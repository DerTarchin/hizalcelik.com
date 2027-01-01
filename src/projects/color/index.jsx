import { Caption, GalleryCard, ImageCard, ImageGrid, ImageLink, SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="animation" ratio="1920/1080" title="Color Theory (PowerPoint Animation)" autoplay silent />
      <p>
        This was my final for Color Theory, a class that was mostly paint and paper. For the last few weeks
        we could work on anything we wanted, in any medium, so I went back to my favorite one, PowerPoint. I
        made a short motion graphics piece in the style of an Apple ad: five people in five places, each with
        an Apple product, and each in a world with its own colors.
      </p>
      <p>
        There is no video editing and no After Effects here. The video above is just a screen recording of the
        slideshow playing.
      </p>
      <ImageGrid images={['kitchen.png', 'car.png', 'studio.png', 'park.png', 'office.png']} spaced />
      <p>
        The scenes only last a few seconds each, so color does most of the work. Every scene has one small
        palette that sets its mood and tells you right away that you're somewhere new. The{' '}
        <ImageLink image="kitchen">kitchen</ImageLink> is warm pinks and reds, the{' '}
        <ImageLink image="car">car</ImageLink> is teal from the seats to the sky, the{' '}
        <ImageLink image="studio">art studio</ImageLink> is pale pastels on cream, and the{' '}
        <ImageLink image="park">park</ImageLink> is all greens.
      </p>
      <p>
        Then the <ImageLink image="office">office</ImageLink> takes the color away. The city, the desk and
        the person are all gray, and the light blue laptop is the one thing that stands out.
      </p>
      <p>
        Inside each palette I saved the contrast for what you should look at. The "Hey, Siri" bubble is mint
        in the pink kitchen and pink in the teal car, and the headphones and logos are always white.
      </p>
      <GalleryCard images={['palette_blossoms.png', 'palette_beach.png', 'palette_limes.png']} textFirst>
        <h3>Picking the Palettes</h3>
        <p>
          I started from photos. I kept a photo and its color swatches next to the slide while I worked, and
          colored the scene to match: <ImageLink image="palette_blossoms">cherry blossoms</ImageLink> for the
          kitchen, <ImageLink image="palette_beach">a beach</ImageLink> for the car (the sand became the
          driver), and <ImageLink image="palette_limes">limes</ImageLink> for the park.
        </p>
      </GalleryCard>
      <ImageCard image="freeform.png" right>
        <h3>Drawn in PowerPoint</h3>
        <p>
          Everything except the Apple logo is drawn by hand with PowerPoint's default shapes and{' '}
          <ImageLink image="freeform">freeform polygons</ImageLink>, edited point by point. I drew each scene
          in PowerPoint's default blue first, and only{' '}
          <ImageLink image="blocked">added the colors</ImageLink> once the shapes were there.
        </p>
      </ImageCard>
      <ImageCard image="pan.mp4">
        <h3>Animated by Hand</h3>
        <p>
          The motion is all PowerPoint too. I grouped the shapes into pieces, like a cabinet, a tree or a
          person, and gave each one its own Fly In and Fly Out. There are 80 of them over six slides, most
          under half a second long.
        </p>
        <p>
          Each piece has a slightly different speed and delay, so they overlap instead of moving as one flat
          picture. One scene leaves while the next one comes in from the same direction, which makes the
          separate slides look like{' '}
          <ImageLink image="pan">one camera moving</ImageLink> from the park, past the city and into the
          office.
        </p>
      </ImageCard>
      <h3 className="spaced">Speed-Draw</h3>
      <Video
        name="timelapse"
        ratio="1920/1080"
        title="Color Theory Speed-Draw (PowerPoint Art)"
        autoplay
        silent
        style={{ marginTop: '20px' }}
      />
      <Caption>Drawing and coloring the kitchen, the car and the park.</Caption>
      <SourceLink href="https://media.hiz.al/color/color_theory.pptx" title="Download the PowerPoint" icon="doc" download>
        <p>Play the slideshow, or take it apart to see how it's animated.</p>
      </SourceLink>
    </>
  );
}
