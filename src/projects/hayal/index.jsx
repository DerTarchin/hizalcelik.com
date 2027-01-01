import { FullImage, GalleryCard, ImageCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="film" ratio="1920/1080" title="Hayâl (Daydream) (Sci-fi Short Film)" />
      <p className="sub ta-right">
        <em>Music by Arcade Fire</em>
      </p>
      <p>
        This short film is a visual representation of one of my daydreaming experiences are like, such as when
        I'm sitting on the toilet or stuck in a waiting room. Especially when I'm listening to instrumental
        music, my mind tends to wander and can create unique worlds and scenarios such as this. In Türkish, <em>Hayâl</em> means "dream."
      </p>
      <FullImage image="render2.jpg" spaced />
      <ImageCard image="render1.jpg">
        <p>
          This artwork depicts scenes of what looks like an abandoned civilization, perhaps in the lonely
          depths of an aquatic world, yellowed and forgotten with age. Scenes of frayed ropes, crumbling
          buildings, and murky waters potentially instill feelings of curiousity, cautious wonder, and
          loneliness in the viewer.
        </p>
      </ImageCard>
      <h3 className="spaced">Process</h3>
      <p className="not-spaced">
        This one-day sci-fi studio assignment was to build a world, and I built it using an assortment of
        personal photos and videos, as well as a photocollage from some inspiration of dense, futuristic
        cityscapes.
      </p>
      <GalleryCard images={['loc1.jpg', 'loc2.jpg', 'setting.jpg']} textFirst>
        <p>
          The footage used was actually from my trip to NYC, where a water-based artwork was displayed
          somewhere on the High Line in the meat district.
        </p>
      </GalleryCard>
      <GalleryCard images={['inspo1.jpg', 'inspo2.jpg', 'inspo3.jpg', 'inspo4.jpg', 'inspo5.jpg']}>
        <h3>Inspiration and Collage Sources</h3>
      </GalleryCard>
      <img
        style={{ position: 'absolute', width: '100vw', left: '0', bottom: '0', zIndex: '-1' }}
        className="b-lazy"
        data-src="/assets/media/indie/hayal/full/bg.jpg"
        src="/assets/media/indie/hayal/thumb-xs/bg.jpg"
      />
    </>
  );
}
