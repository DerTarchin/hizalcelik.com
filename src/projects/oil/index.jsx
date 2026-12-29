import { GalleryCard, ImageGrid, ImageLink } from '@/components';

export default function Content() {
  return (
    <>
      <ImageGrid
        images={['selfportrait.jpg', 'dress.jpg', 'uncanny.jpg', 'flight.jpg', 'lily.jpg', 'wave.jpg']}
      />
      <GalleryCard images={['poly.jpg', 'texture.jpg', 'saturation.jpg']}>
        <h3>Experimental Oil Paintings</h3>
        <p>
          These were done as part of class studies. <ImageLink image="texture">Texture Study</ImageLink> was
          to make a painting using only one color, and <ImageLink image="saturation">Saturation Study</ImageLink> was for making the same painting using
          colors that, when desaturated (such as with a black and white photo filter), it all appears to have
          the same color. View the <a target="_blank" href="https://dertarchin.deviantart.com/art/Untitled-463150993">
            original image
          </a>
          .
        </p>
      </GalleryCard>
      <GalleryCard
        images={[
          'rocks_close1.jpg',
          'rocks_close2.jpg',
          'rocks_close3.jpg',
          'rocks_close4.jpg',
          'rocks_close5.jpg',
          'rocks_close6.jpg',
          'rocks_close7.jpg',
          'rocks_close8.jpg',
          'rocks_close9.jpg',
          'rocks1.jpg',
          'rocks2.jpg',
          'rocks3.jpg',
          'rocks4.jpg',
          'rocks5.jpg',
          'rocks6.jpg',
          'rocks7.jpg',
        ]}
      >
        <h3>Physical Painting Series</h3>
      </GalleryCard>
    </>
  );
}
