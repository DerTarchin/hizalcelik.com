import { Caption, FullImage, GalleryCard, ImageCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage image="banner.jpg" />
      <Video name="film" ratio="1920/1080" title="Piper of Hamelin (Animated Short)" spaced />
      <ImageCard image="screen3.jpg" right align="left">
        <p>
          <em>Piper</em>'s art style was inspired by many sources, the most prominent of which was the indie
          game <a>Limbo</a>. The entire animation is designed to be without dialog and exclusively use the
          "mood" portrayed in the music and the movements of the characters.
        </p>
        <p>
          One of the most significant aspects of the animation was using color to portray the feelings of the
          Piper. Blue musical particles is when he is "good," and although the animation is unfinished, red
          particles were going to be used to convey his "evil" phase. Blue is also used for the color of the
          eyes on rats he controls, and red would have been used for the color of the eyes of the kids he
          controls later in the story.
        </p>
      </ImageCard>
      <FullImage image="entrance.jpg" spaced />
      <Caption muted>
        Town Entrance <em>- set design</em>
      </Caption>
      <FullImage image="forest.jpg" spaced />
      <Caption muted>
        Forest <em>- set design</em>
      </Caption>
      <FullImage image="town.jpg" spaced />
      <Caption muted>
        Town <em>- set design</em>
      </Caption>
      <FullImage image="lake.jpg" spaced />
      <Caption muted>
        Lake <em>- set design</em>
      </Caption>
      <GalleryCard images={['puppet.mp4', 'walk.mp4', 'run.mp4', 'rat.mp4', 'girl.mp4', 'boy.mp4']}>
        <h3>Walk Cycles</h3>
      </GalleryCard>
      <div className="parallel spaced">
        <div className="width50">
          <FullImage image="moodboard1.jpg" />
        </div>
        <div className="width50">
          <FullImage image="moodboard2.jpg" />
        </div>
      </div>
      <Caption>
        <em>Mood Boards</em>
      </Caption>
    </>
  );
}
