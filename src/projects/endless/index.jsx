import { FullImage, GalleryCard, ImageCard, ImageLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="film" ratio="1920/800" title="Röyksopp - Keyboard Milk (Sci-fi Fractal Music Video: Endless)" />
      <p>
        This short film was entirely modelled, textured, lit and rendered within the 3D fractal-generation
        software called <a target="_blank" href="http://mandelbulb.com/">
          Mandelbulb 3D
        </a>
        . There was no post-production aside from editing the clips together for the final film. I plan to
        make more scenes in the future and possibly create a set of full-size wallpapers along with another
        short film.
      </p>
      <ImageCard image="bts3.jpg" right>
        <h3>Endless Exploration</h3>
        <p>
          I learned quickly that a fractal-generated project would involve far less control than I'm used to,
          and it became more a matter of <em>exploration</em>. Instead of modeling an object like in
          traditional 3D software, these were already generated with mathematical equations, and one can zoom
          into them endlessly as they constantly regenerate.
        </p>
        <p>
          I would "fly around" with the digital camera, spinning around and zooming in caves and corners until
          I lost all sense of orientation and depth.
        </p>
      </ImageCard>
      <ImageCard image="fractal1.jpg">
        <h3>From Equations to Artworks</h3>
        <p>
          Exploring interesting scenes and views was only part of the fun, the other was playing with lighting
          and colors. Simply by adjusting fog, atmosphere and texture color gradients (which the program gives
          little control over in terms of mapping locations), I could convert a complex spiral pattern into a
          wonderous forest, or an immersive cityscape, or a seemingly enourmous figure. The <ImageLink image="lighting">before-and-after</ImageLink> below really demonstrates this effect.
        </p>
        <p className="sub muted">
          <em>On the left, a default equation with default coloring and render settings.</em>
        </p>
      </ImageCard>
      <FullImage image="lighting.jpg" spaced />
      <p className="sub ta-right">
        <em>
          On the left, the default color, lighting and camera angle when the software is first loaded up and
          an equation is selected. On the right, default color is kept but camera angle, atmosphere and
          lighting have been modified for the final effect.
        </em>
      </p>
      <GalleryCard
        images={[
          'world1.jpg',
          'world2.jpg',
          'world3.jpg',
          'world4.jpg',
          'world5.jpg',
          'world6.jpg',
          'world7.jpg',
          'world8.jpg',
          'world9.jpg',
          'world10.jpg',
        ]}
        textFirst
      >
        <h3>World</h3>
      </GalleryCard>
      <GalleryCard
        images={[
          'metropolis1.jpg',
          'metropolis2.jpg',
          'metropolis3.jpg',
          'metropolis4.jpg',
          'metropolis5.jpg',
          'metropolis6.jpg',
          'metropolis7.jpg',
          'metropolis8.jpg',
        ]}
        textFirst
      >
        <h3>Metropolis</h3>
      </GalleryCard>
      <GalleryCard
        images={[
          'abstract1.jpg',
          'abstract2.jpg',
          'abstract3.jpg',
          'abstract4.jpg',
          'abstract5.jpg',
          'abstract6.jpg',
          'abstract7.jpg',
          'abstract8.jpg',
          'abstract9.jpg',
        ]}
        textFirst
      >
        <h3>Abstract</h3>
      </GalleryCard>
    </>
  );
}
