import { FullImage, GalleryCard, ImageCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This was one of my first attempts at modeling in a 3D software. I wanted to work on something very
        cool, but also one that had a relatively simple shape to make.
      </p>
      <Video name="model" ratio="1280/720" title="USS Enterprise Documentation" spaced />
      <FullImage image="uss_enterprise_designs.jpg" spaced />
      <ImageCard image="screenshot.jpg">
        <h3>Inspiration</h3>
        <p>
          I was quite motivated by the epic Star Trek remake of 2009, and the highly detailed (and well-shot)
          USS Enterprise featured in it. I excitedly started building my model as soon as I finished
          rewatching this film.
        </p>
      </ImageCard>
      <GalleryCard
        images={[
          'uss_enterprise_3D_model_1.jpg',
          'uss_enterprise_3D_model_2.jpg',
          'uss_enterprise_3D_model_3.jpg',
          'uss_enterprise_3D_model_4.jpg',
        ]}
        textFirst
      >
        <h3>Test Renders</h3>
      </GalleryCard>
    </>
  );
}
