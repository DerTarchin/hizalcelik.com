import { GalleryCard, ImageCard, ImageLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        <i>Shapes</i> is a cute little story about acceptance and adaption, told using two different kinds of
        shapes. In it, a square, struggling to move around quickly, learn to "tuck in" its corners to become
        round. Now, being able to move around quickly, the square stumbles upon a group of circles, who treat
        the square as a foreigner and scare it away. As the square slowly returns home, one of the cirlces
        feels bad and tries to follow the square back uphill, but keeps rolling back down. This circle learns
        to become like the square, and pushes out corners, being able to climb the hill without sliding back
        down.
      </p>
      <Video name="animation" ratio="1920/1080" title="Shapes (Animation)" spaced />
      <ImageCard image="smile.mp4">
        <h3>Method</h3>
        <p>
          Because I don't really have the tools for drawing on a computer, I decided to make an old-fashioned,
          hand-drawn animation. Using <ImageLink image="shapes1">cards I cut from poster paper</ImageLink>,
          and a <ImageLink image="shapes2">makeshift lightbox</ImageLink> to allow for layered drawings, <ImageLink image="shapes3">I drew every frame</ImageLink> of the animation. With the <ImageLink image="shapes4">frames drawn</ImageLink>, I then photographed each one, centered it in
          Photoshop, and combined them in Premiere. All the sound effects in the animation were created by me,
          making odd noises with my mouth.
        </p>
      </ImageCard>
      <GalleryCard images={['shapes1.jpeg', 'shapes2.jpeg', 'shapes3.jpeg', 'shapes4.jpeg']} textFirst>
        <h3>Production Photos</h3>
      </GalleryCard>
    </>
  );
}
