import { GalleryCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        <em>Inverse</em> is a simple looping animation of two objects in inversed universes. Handpainted with
        ink and brush, edited in Photosohp and animated with Premiere to create the resulting loop.
      </p>
      <Video name="animation" ratio="1920/1080" title="Square - Handpainted Animation" autoplay silent spaced />
      <GalleryCard images={['bg.jpg', 'curves.jpg', 'bts1.jpg', 'bts2.jpg']}>
        <h3>Stages</h3>
      </GalleryCard>
    </>
  );
}
