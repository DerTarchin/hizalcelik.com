import { FullImage, GalleryCard, ImageCard, ImageLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="film" ratio="1280/544" title="Chirp (Animation)" />
      <p className="sub ta-right">
        <em>Final Video</em>
      </p>
      <p>
        <em>Chirp</em> is a short technical experiment on basic 3D modeling, environment creation, and using
        3D deformers. Although the assignment this was for only wanted us to use 3D deformers, I wanted to
        push myself to explore Vue xStream software and modeling my own basic bird, too.
      </p>
      <GalleryCard images={['inspo.jpg', 'bird.jpg', 'bts1.jpg', 'bts2.jpg', 'rendered.jpg']}>
        <h3>Designing the Bird</h3>
        <p>
          Instead of downloading a model like I did for the tree, I wanted to make the bird from scratch using
          my limited 3D modeling knowledge. I wanted the bird to be simple and cute, inspired by the short <a href="https://en.wikipedia.org/wiki/For_the_Birds_(film)" target="_blank">
            <em>For the Birds</em>
          </a> by Pixar Studios.
        </p>
      </GalleryCard>
      <ImageCard image="process.mp4">
        <h3>Environment</h3>
        <p>
          The software Vue xStream allows an artist to create any shape or form and apply photorealistic
          textures to it, making <ImageLink image="panavision">this scene</ImageLink> look more like a photo
          than a 3D render.
        </p>
      </ImageCard>
      <GalleryCard images={['vue.jpg', 'chirp.mp4', 'bounce1.mp4', 'bounce2.mp4', 'drop.mp4']} textFirst>
        <h3>Animation and modeling</h3>
      </GalleryCard>
      <FullImage image="panavision.jpg" spaced />
    </>
  );
}
