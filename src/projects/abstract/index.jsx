import { FullImage, GalleryCard, ImageCard, ImageLink, Vimeo, YouTube } from '@/components';

export default function Content() {
  return (
    <>
      <Vimeo id="235269002" ratio="2.35:1" />
      <ImageCard image="bts.jpeg">
        <h3>Mixed Media, Found Footage</h3>
        <p>
          The footage used in this video is made up of a variety of sources, including found footage, clips
          from movies and music videos, and video clips I shot using a <ImageLink image="bts">macro lens in our studio</ImageLink>.
        </p>
      </ImageCard>
      <h2 className="spaced">Part I</h2>
      <p className="not-spaced">
        The first part of this video focuses on abstract and unknown shapes, whisps, fluids and more, set to
        an eerie, growing soundtrack. The scenes are reminiscint of art films, <i>2001: A Space Odyssey</i>,
        and other abstract sci-fi scenes. The part is almost entirely a reddish tone, giving a sense of
        danger. The soundtrack was inspired by the various "super slow motion" songs, where <a href="https://www.youtube.com/watch?v=QspuCt1FM9M" target="_blank">
          a song is slowed down so much that it becomes this eerie, ambient track
        </a>
        .
      </p>
      <FullImage image="i7.jpg" spaced />
      <GalleryCard images={['i1.jpg', 'i2.jpg', 'i3.jpg', 'i4.jpg', 'i5.jpg', 'i6.jpg', 'i8.jpg']} textFirst>
        <h3>Part I</h3>
      </GalleryCard>
      <h2 className="spaced">Part II</h2>
      <p className="not-spaced">
        The second part of this video remixes modified footage from films like <a href="https://www.imdb.com/title/tt0770802/" target="_blank">
          Samsara
        </a>
        , <a href="https://www.imdb.com/title/tt0103767/" target="_blank">
          Baraka
        </a> and <a href="https://www.imdb.com/title/tt0085809" target="_blank">
          Koyaanisqatsi
        </a>
        , and ends with scenes from the music video <a href="https://www.youtube.com/watch?v=a3XOGnamm1w" target="_blank">
          <i>Horizons</i> by Bassnectar
        </a>
        . It is a more driving, awe-inspring segment showing parallel worlds and dizzying effects.
      </p>
      <FullImage image="ii4.jpg" spaced />
      <GalleryCard
        images={[
          'ii1.jpg',
          'ii2.jpg',
          'ii3.jpg',
          'ii5.jpg',
          'ii6.jpg',
          'ii7.jpg',
          'ii8.jpg',
          'ii9.jpg',
          'ii10.jpg',
          'ii11.jpg',
          'ii12.jpg',
          'ii13.jpg',
          'ii14.jpg',
          'ii15.jpg',
          'ii16.jpg',
          'ii17.jpg',
        ]}
        textFirst
      >
        <h3>Part II</h3>
      </GalleryCard>
      <h2 className="spaced">Various Visual Tests</h2>
      <YouTube id="DFIaJ5zHeDU" spaced />
      <p className="sub ta-right">
        Final blob scene render, which uses video of a camera strapped to a bike wheel in the night.
      </p>
      <YouTube id="EHCnPiVKwXY" spaced />
      <p className="sub ta-right">Blob test 2</p>
      <YouTube id="LLSuLITgCcM" spaced />
      <p className="sub ta-right">Blob test 2</p>
      <YouTube id="SfEnaZfHW4s" spaced ratio="2.35:1" />
      <p className="sub ta-right">
        A scene from <a href="https://www.imdb.com/title/tt0770802/" target="_blank">
          Samsara
        </a>
        , slowed down several times
      </p>
    </>
  );
}
