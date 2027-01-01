import { FullImage, GalleryCard, ImageCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This wild, colorful video was designed as a backdrop to a team performing in Pittsburgh's annual
        fashion show <a href="https://www.lunargala.org/" target="_blank">
          Lunar Gala
        </a> (this is the <a href="https://www.youtube.com/watch?v=qA_eEz5e2Go" target="_blank">
          2015 promo
        </a>
        ). The team's theme was '80s, and they asked us to create a video that would complement the performing
        models' performance on the stage, to the tune of Cyndi Lauper's <i>Girls Just Want To Have Fun</i>.
      </p>
      <Video name="remix" ratio="1280/720" title="80s" spaced />
      <ImageCard image="production_2.jpeg">
        <h3>Colors!</h3>
        <p>
          When planning the video, we discussed what comes to mind when we think of '80s culture and imagery,
          and most of them about bold colors, fashion and designs. We decided that using a blacklight for
          creating abstract colorful images and visualizations would perfectly complement the outfits designed
          by the fashion team we were creating this for.
        </p>
      </ImageCard>
      <FullImage image="production_5.jpeg" spaced />
      <GalleryCard
        images={[
          'production_3.jpeg',
          'production_6.jpeg',
          'production_7.jpeg',
          'production_8.jpeg',
          'production_9.jpeg',
        ]}
        textFirst
      >
        <h3>Production Photos</h3>
      </GalleryCard>
    </>
  );
}
