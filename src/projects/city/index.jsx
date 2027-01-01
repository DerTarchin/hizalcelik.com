import { GalleryCard, ImageCard, ImageLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="animation" ratio="1920/1080" title="City (PowerPoint Animation)" autoplay silent />
      <p>
        I have always been fascinated by the dark, grimy cities of the future portrayed in anime, movies and
        games. However many of today’s movies and media depict rather dark themes like drugs and crime. I
        wanted to recreate that atmosphere but transform violence to love and friction to unity, with the
        lives of millions all working together in unison in an immense metropolitan universe. I was inspired
        to recreate <a target="_blank" href="https://web.archive.org/web/20151107221134/http://jonasdero.deviantart.com/art/Payoff-214576589">
          this image
        </a> in one of my personal favorites for an artistic medium, PowerPoint, but change it to reflect a more
        positive, romantic image.
      </p>
      <p className="sub muted" style={{ marginTop: '0' }}>
        <em>Artist's Statement, Hızal Çelik 2015</em>
      </p>
      <ImageCard image="screenshot.jpg" right>
        <h3>45,000 Shapes</h3>
        <p>
          This artwork is made solely using default shapes, formatting and effects available in Microsoft
          Office PowerPoint. <ImageLink image="screenshot">The shapes</ImageLink> are simply ellipses, lines,
          rectangles and custom freeform polygons. The total number of shapes passed 45,000.
        </p>
      </ImageCard>
      <GalleryCard images={['blocking.jpg', 'step1.jpg', 'step2.jpg', 'step3.jpg']}>
        <h3>steps</h3>
        <p>
          The first step is was to <ImageLink image="blocking">block out</ImageLink> the buildings. Then I
          created the <ImageLink image="step1">buildings</ImageLink>, added <ImageLink image="step2">lights</ImageLink>, and lastly added the "
          <ImageLink image="step3">characters</ImageLink>" layer on top.
        </p>
      </GalleryCard>
      <GalleryCard images={['layer1.jpg', 'layer2.jpg', 'layer3.jpg', 'layer4.jpg', 'layer5.jpg']} black>
        <h3>Layered Design</h3>
        <p>
          In order for PowerPoint not to crash or lag from the number of drawn shapes, I separated the
          buildings into <ImageLink image="layer1">layers</ImageLink>. Each layer was saved as a PNG and was
          placed in a new, fresh slide.
        </p>
        <p>
          By using this layered image method, instead of animating the thousands of shapes, the final slide
          only contained five images (the layers).
        </p>
      </GalleryCard>
      <GalleryCard images={['porsche.jpg', 'delorean.jpg', 'nissan.jpg', 'traffic.jpg']} textFirst>
        <h3>Vehicles</h3>
        <p>
          The artwork contains many vehicles flying around in the background. Although the "farthest" looking
          air-traffic patterns are only comprised of colored faded circles of light, the "closer" vehicles are
          actually fully rendered and based off of actual vehicle designs, including a <ImageLink image="porsche">Porsche</ImageLink>, the <ImageLink image="delorean">Delorean</ImageLink>
          , and <ImageLink image="nissan">my own car</ImageLink>.
        </p>
      </GalleryCard>
      <h3 className="spaced">De-construction Timelapse</h3>
      <Video name="timelapse" ratio="1920/1080" title="City Speed-Draw (PowerPoint Art)" autoplay silent style={{ marginTop: '20px' }} />
    </>
  );
}
